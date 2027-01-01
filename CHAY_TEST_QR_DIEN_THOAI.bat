@echo off
chcp 65001 >nul
title Sổ tay chiến sĩ số - Lữ đoàn 210 (Test QR Wi-Fi)
cd /d "%~dp0"
python start_qr_server.py
pause
