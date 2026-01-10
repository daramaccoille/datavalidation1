import google.generativeai as genai
from config import GEMINI_API_KEY
import json

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel('gemini-pro')

def calculate_grade(score, total):
    """
    Maps a percentage to a CCEA-style grade.
    Approximate boundaries: 90=A*, 80=A, 70=B, 65=C*, 60=C, 50=D, 40=E, 30=F
    """
    if total == 0: return "U"
    percentage = (score / total) * 100
    
    if percentage >= 90: return "A*"
    if percentage >= 80: return "A"
    if percentage >= 70: return "B"
    if percentage >= 65: return "C*"
    if percentage >= 60: return "C"
    if percentage >= 50: return "D"
    if percentage >= 40: return "E"
    if percentage >= 30: return "F"
    return "U"

def format_quiz_context(questions, answers_json):
    """
    Formats the quiz attempt into a string for the AI.
    """
    transcript = "Student Quiz Attempt:\n"
    answers = json.loads(answers_json)
    
    # Create a map of q_id -> student answer
    ans_map = {a['question_id']: a['answer_text'] for a in answers}
    
    for q in questions:
        # Assuming questions list has 'id' matching 'question_id' or we iterate differently
        # For simplicity in Phase 1 (without full PDF parsing yet), we use what we have.
        # IF we don't have question text here, we might just evaluate the answer text abstractly 
        # OR we rely on the prompt to infer context if the user provided it.
        pass
        
    # Since we don't have full Question Text in the DB (only page images), 
    # we will ask the AI to evaluate based on the "Answer Text" quality alone 
    # OR we need the PDF text (which we will add in the next step).
    
    return json.dumps(answers, indent=2)

def agent_grade_attempt(answers_json, quiz_id, assets_dir):
    """
    Uses Gemini to grade the attempt, injecting Mark Scheme context if available.
    """
    try:
        # 1. Get Mark Scheme Text
        from mark_scheme_parser import MarkSchemeParser
        parser = MarkSchemeParser(assets_dir)
        mark_scheme_text = parser.get_mark_scheme_text(quiz_id)
        
        answers = json.loads(answers_json)
        attempt_text = "\n".join([f"Q: {a['question_id']}\nA: {a['answer_text']}" for a in answers])
        
        system_prompt = "You are a strict GCSE Digital Technology teacher."
        if mark_scheme_text:
            system_prompt += " Use the official Mark Scheme provided below to grade the answers accuratey."
        
        prompt = f"""
        {system_prompt}
        
        Task: Grade the following student answers.
        
        Student Answers:
        {attempt_text}
        
        Official Mark Scheme (Context):
        {mark_scheme_text if mark_scheme_text else "No specific mark scheme text found. Grade based on expert knowledge of GCSE Digital Technology."}
        
        Output Requirements:
        1. Give a score out of {len(answers) * 5} (Use your judgment based on the mark scheme).
        2. Provide short, constructive feedback (max 3 sentences).
        3. Return JSON format: {{ "score": <int>, "feedback": "<string>" }}
        """
        
        response = model.generate_content(prompt)
        result = json.loads(response.text.strip('`').replace('json\n', ''))
        
        grade = calculate_grade(result['score'], len(answers) * 5)
        
        return {
            "grade": grade,
            "score": result['score'],
            "feedback": result['feedback']
        }
    except Exception as e:
        print(f"AI Grading Error: {e}")
        return {
            "grade": "N/A",
            "score": 0,
            "feedback": "AI Grading unavailable."
        }
