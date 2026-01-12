@echo off
echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Starting Virtual ESP32 Simulation...
echo Make sure serviceAccountKey.json is in this folder!
echo.
python virtual_esp32.py

pause
