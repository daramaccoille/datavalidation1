
import os
import fitz # PyMuPDF
import json
import sqlite3

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_FILE = os.path.join(BASE_DIR, "quiz_app.db")
METADATA_FILE = os.path.join(BASE_DIR, "assets", "metadata.json")

# Simple Keyword Map
# This could be improved significantly.
TOPIC_KEYWORDS = {
    "Data": ["data", "validation", "verification", "check digit", "range check", "transcription", "encoding"],
    "Images": ["image", "pixel", "bitmap", "vector", "resolution", "compression", "jpeg", "png", "gif"],
    "Sounds": ["sound", "audio", "sample rate", "midi", "compression", "mp3", "wav"],
    "Portability": ["portable", "mobile", "smartphone", "tablet", "battery", "wifi"],
    "Spreadsheets": ["spreadsheet", "formula", "function", "graph", "chart", "model", "excel"],
    "Databases": ["database", "table", "record", "field", "query", "sql", "report", "relationship"],
    "Software": ["software", "application", "system", "os", "operating system", "utility", "open source"],
    "Hardware": ["hardware", "cpu", "ram", "rom", "storage", "input", "output", "device", "peripheral"],
    "Cyberspace": ["internet", "web", "html", "browser", "search engine", "email", "voip", "virus", "malware", "hacker", "firewall", "encryption", "password", "phishing"],
    "Networks": ["network", "lan", "wan", "topology", "star", "bus", "server", "client", "packet"],
    "Cloud": ["cloud", "storage", "saas", "paas", "iaas", "drive", "onedrive", "dropbox"],
    "Ethics": ["ethic", "law", "copyright", "gdpr", "data protection", "privacy", "plagiarism"],
    "Health & Safety": ["health", "safety", "ergonomic", "rsi", "eyestrain", "backache"],
    "Employment": ["employment", "job", "teleworking", "remote work", "skills", "training"],
    "Apps": ["app", "mobile app", "interface", "ui", "ux", "design"]
}

def get_db():
    return sqlite3.connect(DB_FILE)

def auto_tag_pdfs():
    print("Starting Auto-Tagging...")
    
    with open(METADATA_FILE, 'r', encoding='utf-8') as f:
        metadata = json.load(f)

    conn = get_db()
    c = conn.cursor()

    count = 0
    
    for quiz_id, content in metadata.items():
        # Get raw PDF path
        # Metadata.json stores pages, but we need the original PDF to be efficient?
        # Or we can just read the PDF again or we can rely on extracted text if we had it.
        # We don't have extracted text, just images.
        # So we must reopen the PDF.
        
        # We need to map pages 1..N to the PDF's pages.
        # `process_pdfs.py` does `doc.load_page(page_num)`.
        
        # We need the PDF filename to load it. 
        # But metadata structure is: { "pdf_id": { "info": {Source...}, "pages": [...] } }
        # Source URL is there, but local path...
        # We saved PDFs in assets/pdfs/...
        # Let's derive path from quiz_id? No, quiz_id is from filename.
        # Let's assume filename matches quiz_id + .pdf in assets/pdfs?
        # Actually in process_pdfs.py: `pdf_filename = os.path.basename(url)`.
        # `item_id = os.path.splitext(pdf_filename)[0]`.
        # So yes, we can find the PDF.
        
        pdf_path = os.path.join(BASE_DIR, "assets", "pdfs", f"{quiz_id}.pdf")
        if not os.path.exists(pdf_path):
            print(f"PDF not found for {quiz_id}, skipping.")
            continue
            
        print(f"Scanning {quiz_id}...")
        try:
            doc = fitz.open(pdf_path)
            
            for page_num in range(len(doc)):
                # Page numbers in metadata assume 1-based indexing for display, but array is 0-based.
                # doc[page_num] is 0-based.
                # In metadata: "page_number": i + 1.
                
                page = doc.load_page(page_num)
                text = page.get_text().lower()
                
                page_id = f"{quiz_id}_page_{page_num + 1}"
                
                found_topics = []
                for topic, keywords in TOPIC_KEYWORDS.items():
                    for kw in keywords:
                        if kw in text:
                            found_topics.append(topic)
                            break
                
                # Insert Tags
                for topic in found_topics:
                    print(f"  -> Tagging Page {page_num+1} with {topic}")
                    note = "Auto-tagged via keywords"
                    c.execute("INSERT OR IGNORE INTO page_tags (page_id, topic, note) VALUES (?, ?, ?)", 
                              (page_id, topic, note))
                    count += 1
            
            doc.close()
        except Exception as e:
            print(f"Error processing {quiz_id}: {e}")

    conn.commit()
    conn.close()
    print(f"Auto-tagging complete. Added {count} tags.")

if __name__ == "__main__":
    auto_tag_pdfs()
