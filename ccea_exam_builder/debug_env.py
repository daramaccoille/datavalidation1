
import sys
import os
print(f"Python Executable: {sys.executable}")
print("Sys Path:")
for p in sys.path:
    print(p)

try:
    import pymupdf
    print("pymupdf imported successfully")
except ImportError as e:
    print(f"Failed to import pymupdf: {e}")

try:
    import fitz
    print("fitz imported successfully")
except ImportError as e:
    print(f"Failed to import fitz: {e}")
