# QUICK FIX - Deploy Manual Dulu

Karena FTP bermasalah, cara tercepat adalah:

## 🚀 DEPLOY MANUAL (10 MENIT):

### STEP 1: Build di Local
```bash
npm run build
```

Ini akan generate folder `dist/` dengan semua file website

### STEP 2: Upload via cPanel File Manager

1. Buka cPanel → File Manager
2. Navigate ke folder target:
   - Untuk domain utama: `public_html/`
   - Untuk subdomain rahmat: `public_html/rahmat/` atau cek di Subdomains
3. Upload semua isi folder `dist/`
4. Done! Website live!

---

## 💡 UNTUK DEPLOYMENT OTOMATIS NANTI:

Gunakan **cPanel Git Deploy** (lebih mudah dari FTP):

### Setup cPanel Git:
1. cPanel → "Git Version Control"
2. Create → Clone dari: https://github.com/rhidayatmajid/bio.git
3. Branch: main
4. Path: public_html/rahmat (sesuaikan)
5. ✅ Auto deploy on push!

---

Mau coba cara mana?
1. Build & upload manual sekarang?
2. Setup cPanel Git Deploy?
3. Fix FTP connection dulu?

Beritahu saya! 🚀
