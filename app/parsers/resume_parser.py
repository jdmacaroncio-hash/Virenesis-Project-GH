import io
import os
from typing import Tuple
from pypdf import PdfReader
import docx

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract all text pages from a PDF byte stream."""
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        text_parts = []
        for i, page in enumerate(reader.pages):
            page_text = page.extract_text()
            if page_text:
                text_parts.append(page_text.strip())
        return "\n\n".join(text_parts)
    except Exception as e:
        raise ValueError(f"Failed to parse PDF document: {str(e)}")

def extract_text_from_docx(file_bytes: bytes) -> str:
    """Extract all paragraph and table text from a DOCX byte stream."""
    try:
        doc = docx.Document(io.BytesIO(file_bytes))
        text_parts = []
        for para in doc.paragraphs:
            if para.text.strip():
                text_parts.append(para.text.strip())
        for table in doc.tables:
            for row in table.rows:
                row_text = " | ".join(cell.text.strip() for cell in row.cells if cell.text.strip())
                if row_text:
                    text_parts.append(row_text)
        return "\n".join(text_parts)
    except Exception as e:
        raise ValueError(f"Failed to parse DOCX document: {str(e)}")

def extract_resume_text(filename: str, file_bytes: bytes) -> Tuple[str, str]:
    """
    Determines file type from extension and extracts plain text.
    Returns (extracted_text, file_type)
    """
    ext = os.path.splitext(filename)[1].lower()
    if ext == ".pdf":
        return extract_text_from_pdf(file_bytes), "pdf"
    elif ext in [".docx", ".doc"]:
        return extract_text_from_docx(file_bytes), "docx"
    elif ext in [".txt", ".md", ".rtf"]:
        try:
            return file_bytes.decode("utf-8", errors="ignore"), "text"
        except Exception:
            return str(file_bytes), "text"
    else:
        # Fallback attempt
        try:
            return extract_text_from_pdf(file_bytes), "pdf"
        except Exception:
            try:
                return extract_text_from_docx(file_bytes), "docx"
            except Exception:
                return file_bytes.decode("utf-8", errors="ignore"), "unknown"
