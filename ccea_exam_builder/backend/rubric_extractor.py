import os
import json
import sqlite3
import google.generativeai as genai
from config import GEMINI_API_KEY
# from main import get_db, execute_query, ASSETS_DIR # REMOVED to avoid Flask dependency

# Setup paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.join(BASE_DIR, "..", "assets")
SQLITE_DB = os.path.join(BASE_DIR, "..", "quiz_app.db")

# Setup Gemini
genai.configure(api_key=GEMINI_API_KEY)

# Use the latest vision-capable model
MODEL_NAME = 'models/gemini-flash-latest' 

def get_db_connection():
    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    return conn

def get_mark_scheme_path(quiz_id):
    # Map any language variant to the English Mark Scheme 
    # Logic: 2025_summer_unit1_ga -> 2025_summer_unit1_en
    
    parts = quiz_id.split('_')
    if len(parts) >= 4:
        # e.g. ["2025", "summer", "unit1", "ga"]
        # Replace language code with "en"
        parts[-1] = "en"
        ms_id = "_".join(parts)
    else:
        ms_id = quiz_id

    filename = f"{ms_id}.pdf"
    base_path = os.path.join(BASE_DIR, "assets", "mark_schemes")
    path = os.path.join(base_path, filename)
    
    if os.path.exists(path):
        return path
        
    print(f"Warning: Mark scheme not found at {path}")
    return None

def extract_rubric_for_page(quiz_id, page_number):
    print(f"--- Extracting Rubric for {quiz_id} Page {page_number} ---")
    
    # 1. Load Page Image
    img_path = os.path.join(ASSETS_DIR, "images", quiz_id, f"page_{page_number}.png")
    if not os.path.exists(img_path):
        print(f"Error: Image not found at {img_path}")
        return None
        
    print(f"Image found: {img_path}")
    
    # 2. Get Mark Scheme PDF Text
    # We use PyMuPDF to extract text. 
    import fitz # PyMuPDF
    pdf_path = get_mark_scheme_path(quiz_id)
    if not pdf_path:
         print("Skipping PDF load.")
         return None

    full_text = ""
    try:
        doc = fitz.open(pdf_path)
        for page in doc:
            full_text += page.get_text()
        print(f"Mark Scheme Text Loaded ({len(full_text)} chars).")
    except Exception as e:
        print(f"Error reading PDF: {e}")
        return None
    
    # 3. Construct Prompt
    import PIL.Image
    img = PIL.Image.open(img_path).convert('RGB')
    
    model = genai.GenerativeModel(MODEL_NAME)
    
    prompt = f"""
    You are an Expert Examiner for CCEA Digital Technology.
    
    TASKS:
    1.  **ANALYZE IMAGE**: Look at the EXAM PAGE IMAGE provided. Identify every active question on this page.
        - Ignore headers, footers, or "blank page" warnings.
        - **IMPORTANT**: Note questions that span multiple pages or are restricted (e.g. "Question 1(a) only").
        - **TYPES**: Identify if the question is "Tick Box", "Fill Blank", "Line Drawing", or "Written Text".

    2.  **LOCATE RUBRIC**: Read the MARK SCHEME TEXT provided below. Find the exact marking criteria for the questions identified on the image.
        - Match Question Numbers exactly (e.g. "1(a)", "2(b)(i)").
        - Be careful with shared content: Ensure the answer matches the specific sub-question.

    3.  **EXTRACT DETAILS**: For EACH sub-question found:
        - `id`: The question number (e.g. "4(a)").
        - `max_marks`: Marks available [brackets].
        - `model_answer`: The correct answer(s).
        - `guidance`: Any "Notes", "Do not accept", or "Alternative valid answers".
        - `keywords`: Key terms required (if written text).
        - `type`: One of ["text", "tick_box", "fill_blank", "drawing", "other"].
    
    4.  **OUTPUT**: Return ONLY Valid JSON matching this structure:
        {{
            "page_id": "{quiz_id}_page_{page_number}",
            "questions": [
                {{
                    "id": "1(a)",
                    "type": "text",
                    "max_marks": 2,
                    "model_answer": "...",
                    "guidance": "...",
                    "keywords": ["..."]
                }}
            ],
            "total_page_marks": 2
        }}

    --- MARK SCHEME TEXT START ---
    {full_text[:60000]} 
    --- MARK SCHEME TEXT END ---
    """
    
    # 4. Call AI
    print("Calling Gemini...")
    try:
        response = model.generate_content([prompt, img])
        
        # Cleanup json
        txt = response.text.strip()
        if txt.startswith("```json"):
            txt = txt[7:-3]
        elif txt.startswith("```"):
            txt = txt[3:-3]
            
        data = json.loads(txt)
        print("Extraction Success!")
        return data
        
    except Exception as e:
        print(f"AI Parse Error: {e}")
        # print(f"Raw Output: {response.text}")
        return None

def save_rubric_to_db(data):
    if not data: return
    
    print("Saving to DB...")
    
    # Flatten structure for our DB schema
    page_id = data['page_id']
    quiz_id = "_".join(page_id.split("_")[:-2]) 
    
    questions = data.get('questions', [])
    q_ids = [q['id'] for q in questions]
    total_marks = sum(q.get('max_marks', 0) for q in questions)
    
    model_answers_json = json.dumps(questions)
    q_ids_json = json.dumps(q_ids)
    
    guidance = "\n".join([f"{q['id']}: {q.get('guidance','')}" for q in questions if q.get('guidance')])
    
    import datetime
    created_at = datetime.datetime.now().isoformat()
    
    conn = get_db_connection()
    c = conn.cursor()
    
    sql_replace = """
        INSERT OR REPLACE INTO question_rubrics 
        (page_id, quiz_id, question_identifiers, max_marks, model_answers, marking_guidance, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """
    
    try:
        c.execute(sql_replace, (page_id, quiz_id, q_ids_json, total_marks, model_answers_json, guidance, created_at))
        conn.commit()
        print("Saved.")
    except Exception as e:
        print(f"DB Error: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    # Test Run
    TEST_QUIZ = "2025_summer_unit1_en"
    TEST_PAGE = 14 
    
    result = extract_rubric_for_page(TEST_QUIZ, TEST_PAGE)
    if result:
        print(json.dumps(result, indent=2))
        save_rubric_to_db(result)
