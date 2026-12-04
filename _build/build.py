# Rebuilds every page of the site from data.py (business details, copy) and pages.py (templates).
# Run from anywhere:  python3 _build/build.py
# css/site.css and js/site.js are edited by hand; bump CSS_V / JS_V in pages.py after changing them.
import os
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, "data.py")).read() + "\n" + open(os.path.join(here, "pages.py")).read()
exec(compile(src, "build", "exec"), {"__file__": os.path.join(here, "data.py"), "__name__": "__main__"})
