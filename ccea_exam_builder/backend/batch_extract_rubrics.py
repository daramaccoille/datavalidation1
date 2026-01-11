import os
import json
import time
from rubric_extractor import extract_rubric_for_page, save_rubric_to_db, get_db_connection

# Define ASSETS_DIR locally to avoid main import
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.join(BASE_DIR, "..", "assets")
METADATA_PATH = os.path.join(ASSETS_DIR, "metadata.json")

def load_metadata():
    if not os.path.exists(METADATA_PATH):
        return {}
    with open(METADATA_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)

def get_existing_page_ids():
    conn = get_db_connection()
    c = conn.cursor()
    # Check if table exists
    c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='question_rubrics'")
    if not c.fetchone():
        return set()
        
    c.execute("SELECT page_id FROM question_rubrics")
    existing = {row['page_id'] for row in c.fetchall()}
    conn.close()
    return existing

def batch_process():
    print("--- Starting Batch Rubric Extraction ---")
    
    metadata = load_metadata()
    existing_ids = get_existing_page_ids()
    print(f"Found {len(existing_ids)} existing rubrics in DB.")
    
    total_pages = 0
    processed_count = 0
    
    # Sort for consistent order
    quiz_ids = sorted(metadata.keys())
    
    for quiz_id in quiz_ids:
        quiz_data = metadata[quiz_id]
        pages = quiz_data.get('pages', [])
        
        print(f"\nProcessing Quiz: {quiz_id} ({len(pages)} pages)")
        
        for page in pages:
            page_num = page['page_number']
            page_id = f"{quiz_id}_page_{page_num}"
            
            if page_id in existing_ids:
                print(f"Skipping {page_id} (Already exists)")
                continue
            
            # Rate limit/Safety delay
            # Free Tier is ~15 RPM, so 4 seconds minimum.
            time.sleep(4) 
            
            print(f"EXTRACTING: {page_id}")
            max_retries = 3
            for attempt in range(max_retries):
                try:
                    data = extract_rubric_for_page(quiz_id, page_num)
                    if data:
                        save_rubric_to_db(data)
                        processed_count += 1
                        break # Success
                    else:
                        print(f"Failed to extract for {page_id} (Attempt {attempt+1}/{max_retries})")
                        if attempt < max_retries - 1:
                            time.sleep(10 * (attempt + 1)) # Backoff
                except Exception as e:
                    print(f"Error on {page_id}: {e}")
                    time.sleep(5)
                
            total_pages += 1

    print(f"\n--- Batch Complete ---")
    print(f"Processed: {processed_count} pages.")

if __name__ == "__main__":
    batch_process()
