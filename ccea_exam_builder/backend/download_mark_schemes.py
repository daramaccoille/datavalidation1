import os
import requests

# Base mapping of Year -> URL
URLS = {
    "2025": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2025-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2025-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-MS.pdf",
    "2024": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2024-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2024-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-MS.pdf",
    "2023": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2023-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2023-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-MS.pdf",
    "2022": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2022-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2022-Unit%201%2C%20%28Compulsory%20Core%29%20Digital%20Technology-MS.pdf",
    "2021": "https://ccea.org.uk/downloads/docs/Past-Papers/cleared/GCSE/GCSE%20Digital%20Technology%20%282017%29/2021-Summer/Standard/0/GCSE-Digital%20Technology-478-Summer2021-Unit%201%20%3A%20%28Compulsory%20Core%29%20Digital%20Technology-MS.pdf"
}

# Target Directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEST_DIR = os.path.join(BASE_DIR, "assets", "mark_schemes")
os.makedirs(DEST_DIR, exist_ok=True)

def download_file(url, filename):
    filepath = os.path.join(DEST_DIR, filename)
    if os.path.exists(filepath):
        print(f"Skipping {filename} (already exists)")
        return
        
    print(f"Downloading {filename}...")
    try:
        response = requests.get(url)
        response.raise_for_status()
        with open(filepath, 'wb') as f:
            f.write(response.content)
        print(f"Saved to {filepath}")
    except Exception as e:
        print(f"Failed to download {url}: {e}")

def main():
    print(f"Downloading Mark Schemes to {DEST_DIR}")
    
    for year, url in URLS.items():
        # Naming convention: {year}_summer_unit1_en.pdf
        # We assume these are the EN versions.
        filename = f"{year}_summer_unit1_en.pdf"
        download_file(url, filename)
        
        # Optional: Setup symlinks or copies for _ga (Irish) if we assume same MS layout?
        # Or let rubric extractor handle fallback.
        # Let's just download the base EN files for now.

if __name__ == "__main__":
    main()
