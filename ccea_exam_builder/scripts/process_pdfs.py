
import os
import requests
import requests
try:
    import pymupdf
except ImportError:
    import fitz as pymupdf
import json

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
PDF_DIR = os.path.join(ASSETS_DIR, "pdfs")
IMAGES_DIR = os.path.join(ASSETS_DIR, "images")
METADATA_FILE = os.path.join(ASSETS_DIR, "metadata.json")

# Define the PDFs to process
pdf_base_urls = [
    {
        "id": "2025_summer_unit1_en",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2025-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2025-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-Paper.pdf",
        "year": 2025,
        "language": "en",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    },
    {
        "id": "2025_summer_unit1_ga",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2025-Summer/Irish%20Medium/0/GCSE-Digital%20Technology-478-Summer2025-Aonad%201%3A%20%28Cro%C3%AD-%C3%81bhar%20%C3%89igeantach%29%20Teicneola%C3%ADocht%20Dhigiteach-Paper.pdf",
        "year": 2025,
        "language": "ga",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    },
    {
        "id": "2024_summer_unit1_ga",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2024-Summer/Irish%20Medium/0/GCSE-Digital%20Technology-478-Summer2024-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology%29-Paper.pdf",
        "year": 2024,
        "language": "ga",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    },
    {
        "id": "2023_summer_unit1_ga",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2023-Summer/Irish%20Medium/0/GCSE-Digital%20Technology-478-Summer2023-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-Paper.pdf",
        "year": 2023,
        "language": "ga",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    },
    {
        "id": "2022_summer_unit1_ga",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2022-Summer/Irish%20Medium/0/GCSE-Digital%20Technology-478-Summer2022-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-Paper.pdf",
        "year": 2022,
        "language": "ga",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    }
]

# Attempt to deduce English papers (Standard) based on patterns if not explicitly provided, 
# but for now we stick to what is known or highly likely.
# The user provided a 2023 MS link which hints at the 2023 Paper link.
PDF_SOURCES = pdf_base_urls + [
    {
        "id": "2023_summer_unit1_en",
        "url": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2023-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2023-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-Paper.pdf",
        "year": 2023,
        "language": "en",
        "topic": "Unit 1 Digital Technology",
        "exam_board": "CCEA"
    }
]

def download_pdf(url, dest_path):
    if os.path.exists(dest_path):
        print(f"File already exists: {dest_path}")
        return
    print(f"Downloading {url} to {dest_path}...")
    response = requests.get(url, stream=True)
    response.raise_for_status()
    with open(dest_path, 'wb') as f:
        for chunk in response.iter_content(chunk_size=8192):
            f.write(chunk)
    print("Download complete.")

def convert_pdf_to_images(pdf_path, output_dir_base, item_id):
    doc = pymupdf.open(pdf_path)
    metadata_entries = []
    
    # Create specific directory for this PDF's images
    images_dir = os.path.join(IMAGES_DIR, item_id)
    os.makedirs(images_dir, exist_ok=True)
    
    print(f"Converting {pdf_path} to images in {images_dir}...")
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        # Zoom = 2 for higher resolution
        mat = pymupdf.Matrix(2, 2)
        pix = page.get_pixmap(matrix=mat)
        
        image_filename = f"page_{page_num + 1}.png"
        image_path = os.path.join(images_dir, image_filename)
        rel_image_path = os.path.join("assets", "images", item_id, image_filename).replace("\\", "/")
        
        pix.save(image_path)
        
        metadata_entries.append({
            "page_number": page_num + 1,
            "image_path": rel_image_path,
            "pdf_id": item_id
        })
        
    print(f"Converted {len(doc)} pages.")
    return metadata_entries

def main():
    os.makedirs(PDF_DIR, exist_ok=True)
    os.makedirs(IMAGES_DIR, exist_ok=True)
    
    all_metadata = []
    
    # Load existing metadata if it exists to append/update? 
    # For now, we'll just rebuild it or separate it by PDF ID.
    
    papers_metadata = {}
    
    for source in PDF_SOURCES:
        pdf_filename = f"{source['id']}.pdf"
        pdf_path = os.path.join(PDF_DIR, pdf_filename)
        
        try:
            download_pdf(source['url'], pdf_path)
            
            page_entries = convert_pdf_to_images(pdf_path, IMAGES_DIR, source['id'])
            
            papers_metadata[source['id']] = {
                "info": source,
                "pages": page_entries
            }
            
        except Exception as e:
            print(f"Error processing {source['id']}: {e}")

    # Save metadata
    with open(METADATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(papers_metadata, f, indent=2, ensure_ascii=False)
    
    print(f"Metadata saved to {METADATA_FILE}")

if __name__ == "__main__":
    main()
