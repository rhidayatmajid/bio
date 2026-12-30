@echo off
echo ==================================
echo GITHUB SECRETS - QUICK SETUP
echo ==================================
echo.
echo LANGKAH 1: Install GitHub CLI
echo ------------------------------
echo Jalankan: winget install --id GitHub.cli
echo.
echo LANGKAH 2: Login ke GitHub
echo ------------------------------
echo Jalankan: gh auth login
echo.
echo LANGKAH 3: Set Secrets (ganti dengan info FTP Anda)
echo ------------------------------
echo gh secret set FTP_SERVER --body "ftp.mitasen.com" --repo rhidayatmajid/bio
echo gh secret set FTP_USERNAME --body "your_username" --repo rhidayatmajid/bio
echo gh secret set FTP_PASSWORD --body "your_password" --repo rhidayatmajid/bio
echo.
echo ATAU gunakan cara manual di browser:
echo https://github.com/rhidayatmajid/bio/settings/secrets/actions
echo.
pause
