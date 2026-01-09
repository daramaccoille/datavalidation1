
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
    page_id: str
    topic: str
    note: Optional[str] = None

class Grade(BaseModel):
    attempt_id: str
    score: int # e.g. out of 100 or 10.
    feedback: str
    teacher_id: str

# Bilingual Topics
TOPICS = [
    {"id": "Data", "en": "Data", "ga": "Sonraí"},
    {"id": "Images", "en": "Images", "ga": "Íomhánna"},
    {"id": "Sounds", "en": "Sounds", "ga": "Fuaimeanna"},
    {"id": "Portability", "en": "Portability", "ga": "iniompartha"},
    {"id": "Spreadsheets", "en": "Spreadsheets", "ga": "Scidil"},
    {"id": "Databases", "en": "Databases", "ga": "Bunachar Sonraí"},
    {"id": "Software", "en": "Software", "ga": "Bogearraí"},
    {"id": "Hardware", "en": "Hardware", "ga": "Crua-earraí"},
    {"id": "Cyberspace", "en": "Cyberspace", "ga": "Cibearspás"},
    # Network Security merged into Cyberspace/Networks
    {"id": "Networks", "en": "Networks", "ga": "Líonraí"},
    {"id": "Cloud", "en": "Cloud", "ga": "Scamall"},
    {"id": "Ethics", "en": "Ethics", "ga": "Eitic"},
    {"id": "Health & Safety", "en": "Health & Safety", "ga": "Sláinte & Sábháilteacht"},
    {"id": "Employment", "en": "Employment", "ga": "Fostaíocht"},
    {"id": "Apps", "en": "Apps", "ga": "Feidhmchláir"}
]
