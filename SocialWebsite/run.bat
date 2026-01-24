@echo off
cd /d "C:\Users\USER\OneDrive\Desktop\SocialWebsite\public"
echo Opening SocialHub Website...
echo.
echo Starting local server...
timeout /t 2 /nobreak
start http://localhost:8000
python -m http.server 8000 2>nul || python3 -m http.server 8000
