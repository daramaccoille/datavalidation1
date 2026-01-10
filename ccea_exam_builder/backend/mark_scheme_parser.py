import fitz  # PyMuPDF
import os

class MarkSchemeParser:
    def __init__(self, assets_dir):
        self.assets_dir = assets_dir
        self.pdfs_dir = os.path.join(assets_dir, "pdfs")

    def get_mark_scheme_text(self, quiz_id):
        """
        Attempts to find and parse the mark scheme for a given quiz_id.
        Returns the text content or None if not found.
        """
        # 1. Infer Mark Scheme Filename from Quiz ID
        # Quiz IDs look like: '2025_summer_unit1_en'
        # Mark schemes look like: '2025_summer_unit1_en_mark_scheme.pdf'
        
        # Simple heuristic: Append '_mark_scheme.pdf'
        filename = f"{quiz_id}_mark_scheme.pdf"
        pypdf_path = os.path.join(self.pdfs_dir, filename)
        
        if not os.path.exists(pypdf_path):
            print(f"Mark Scheme not found: {pypdf_path}")
            return None
            
        return self._extract_text(pypdf_path)

    def _extract_text(self, pdf_path):
        try:
            doc = fitz.open(pdf_path)
            text = ""
            for page in doc:
                text += page.get_text() + "\n"
            return text
        except Exception as e:
            print(f"Error reading PDF {pdf_path}: {e}")
            return None
