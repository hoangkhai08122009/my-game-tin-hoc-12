from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="CSS Studio 12 • Đấu Trường Tin Học QR",
    layout="wide",
)

BASE_DIR = Path(__file__).parent
WEB_DIR = BASE_DIR / "web"


def build_standalone_html() -> str:
    html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    css = (WEB_DIR / "style.css").read_text(encoding="utf-8")
    js = (WEB_DIR / "script.js").read_text(encoding="utf-8")

    # Nhúng trực tiếp CSS và JS vào HTML khi render trong iframe của Streamlit
    html = html.replace('<link rel="stylesheet" href="style.css" />', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="script.js"></script>', f"<script>\n{js}\n</script>")
    return html


st.markdown(
    """
    <style>
      .block-container { padding-top: 0.75rem; padding-bottom: 0.75rem; max-width: 100%; }
      iframe { border: none; border-radius: 16px; }
    </style>
    """,
    unsafe_allow_html=True,
)

components.html(build_standalone_html(), height=920, scrolling=True)
   
