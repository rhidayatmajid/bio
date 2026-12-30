#!/bin/bash

echo "=================================="
echo "GITHUB SECRETS CONFIGURATION"
echo "=================================="
echo ""
echo "Jalankan command ini di terminal setelah install GitHub CLI:"
echo ""
echo "# Install GitHub CLI (jika belum ada):"
echo "# Windows: winget install --id GitHub.cli"
echo ""
echo "# Login ke GitHub"
echo "gh auth login"
echo ""
echo "# Tambahkan secrets (ganti dengan info FTP Anda)"
echo 'gh secret set FTP_SERVER --body "ftp.mitasen.com" --repo rhidayatmajid/bio'
echo 'gh secret set FTP_USERNAME --body "your_ftp_username" --repo rhidayatmajid/bio'
echo 'gh secret set FTP_PASSWORD --body "your_ftp_password" --repo rhidayatmajid/bio'
echo ""
echo "# Verifikasi secrets"
echo "gh secret list --repo rhidayatmajid/bio"
echo ""
echo "=================================="
