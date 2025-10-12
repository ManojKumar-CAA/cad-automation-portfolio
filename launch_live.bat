@echo off
echo ------------------------------------------------------------
echo   🚀 Starting Next.js Project and Exposing via ngrok
echo ------------------------------------------------------------

:: Step 1 — Kill any running ngrok sessions
echo 🔄 Stopping old ngrok sessions...
taskkill /F /IM ngrok.exe >nul 2>&1

:: Step 2 — Navigate to your project folder
cd /d "C:\Users\lenovo\Desktop\New folder"

:: Step 3 — Build the Next.js app
echo 🏗️  Building Next.js project...
npm run build

:: Step 4 — Start the Next.js app in background
echo 🚀 Starting server on localhost:3000 ...
start cmd /k "npm start"

:: Step 5 — Wait for the server to be ready
timeout /t 10 >nul

:: Step 6 — Start ngrok tunnel
echo 🌍 Launching ngrok tunnel...
start cmd /k "ngrok http 3000"

:: Step 7 — Wait a few seconds for ngrok to initialize
timeout /t 5 >nul

:: Step 8 — Open ngrok web interface in browser (shows your public URL)
start http://127.0.0.1:4040

echo ✅ All done! Your site is live via ngrok.
pause
