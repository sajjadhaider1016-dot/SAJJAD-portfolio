@echo off
rem ------------------------------------------------------------------
rem  build_film.bat — Windows launcher for build_film.sh
rem  The build logic lives in ONE place (build_film.sh) so the two can
rem  never drift apart. Git for Windows provides bash.
rem
rem  Options (set before running):
rem    set FFMPEG=C:\path\to\ffmpeg.exe
rem    set WM=1720:990:170:66      (Veo watermark box, or WM=none)
rem    set XFADE=0.25
rem ------------------------------------------------------------------
setlocal
cd /d "%~dp0"

where bash >nul 2>nul
if errorlevel 1 (
  if exist "%ProgramFiles%\Git\bin\bash.exe" (
    set "BASH=%ProgramFiles%\Git\bin\bash.exe"
  ) else (
    echo bash not found. Install Git for Windows: winget install Git.Git
    exit /b 1
  )
) else (
  set "BASH=bash"
)

if not defined FFMPEG (
  where ffmpeg >nul 2>nul
  if errorlevel 1 (
    echo ffmpeg not found. Install it: winget install ffmpeg   or   set FFMPEG=C:\path\to\ffmpeg.exe
    exit /b 1
  )
)

"%BASH%" ./build_film.sh
exit /b %errorlevel%
