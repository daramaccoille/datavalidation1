
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class UserLogin(BaseModel):
    email: str
    pin: str

class User(BaseModel):
    id: str
    email: str
    pin: str
    created_at: datetime

class AttemptMatch(BaseModel):
    question_id: str  # e.g., "2025_summer_unit1_en_page_1"
    answer_text: str

class AttemptSubmission(BaseModel):
    user_id: str
    quiz_id: str
    answers: List[AttemptMatch]

class Attempt(BaseModel):
    id: str
    user_id: str
    quiz_id: str
    answers: List[AttemptMatch]
    timestamp: datetime

class Topic(BaseModel):
    id: str
    name: str

class PageTag(BaseModel):
    page_id: str # e.g. "2025_summer_unit1_en_page_1"
    topic: str

TOPICS = [
    "Data", "Images", "Sounds", "Portability", "Spreadsheets", 
    "Databases", "Software", "Hardware", "Cyberspace", 
    "Network Security", "Networks", "Cloud", "Ethics", 
    "Health & Safety", "Employment", "Apps"
]
