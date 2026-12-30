# Deployment Guide

## Repository Setup ✅

Your project is now configured with:

- **Git Remote**: `https://github.com/rhidayatmajid/bio.git`
- **Target Domain**: `rahmat.mitasen.com`
- **CV Location**: `public/cv.html` (accessible at `/cv.html`)

---

## CI/CD Configuration

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically:

1. Build the project when you push to `main` branch
2. Deploy to `rahmat.mitasen.com` via FTP

### Required GitHub Secrets

Go to your repository on GitHub:
1. Navigate to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret** and add:

| Secret Name | Description | Example |
|-------------|-------------|---------|
| `FTP_SERVER` | Your FTP server address | `ftp.mitasen.com` or IP address |
| `FTP_USERNAME` | FTP username | Your cPanel/hosting username |
| `FTP_PASSWORD` | FTP password | Your FTP password |
| `VITE_SUPABASE_URL` | (Optional) Supabase URL | `https://xxx.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | (Optional) Supabase key | `eyJhbG...` |

---

## First Deployment Steps

### 1. Push to GitHub

```bash
# Check status
git status

# Add all files
git add .

# Commit changes
git commit -m "Initial setup: CV integration and CI/CD"

# Push to main branch (will trigger deployment)
git push -u origin main
```

### 2. Monitor Deployment

After pushing:
1. Go to your GitHub repository
2. Click the **Actions** tab
3. Watch the deployment progress
4. Once complete, visit `https://rahmat.mitasen.com`

---

## Project Structure

```
.
├── .github/workflows/
│   └── deploy.yml          # CI/CD configuration
├── public/
│   ├── cv.html            # Your professional CV ✨
│   ├── _redirects         # Routing rules
│   └── ...                # Other static assets
├── src/
│   ├── components/        # React components
│   ├── pages/            # Page routes
│   └── ...
├── package.json
└── README.md
```

---

## Accessing Your CV

Once deployed, your CV will be available at:
- **Direct link**: `https://rahmat.mitasen.com/cv.html`
- **Main portfolio**: `https://rahmat.mitasen.com/`

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Visit http://localhost:8080

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Customization Options

### Update CV Content
Edit `public/cv.html` to modify your CV content.

### Update Portfolio
- Modify React components in `src/components/`
- Update project data in `src/data/`
- Add new pages in `src/pages/`

### Domain Configuration
If using a custom domain:
1. Update DNS records to point to your server
2. Configure SSL certificate
3. Update `public/_redirects` if needed

---

## Alternative Deployment Methods

### Manual FTP Upload
```bash
npm run build
# Upload contents of dist/ folder to your server's public_html/
```

### Using cPanel Git Deploy
1. Create Git repository in cPanel
2. Add remote: `git remote add cpanel ssh://username@server/~/repo.git`
3. Push: `git push cpanel main`

### Using Netlify/Vercel (Alternative)
```bash
# Netlify
npm install -g netlify-cli
netlify deploy --prod

# Vercel
npm install -g vercel
vercel --prod
```

---

## Troubleshooting

### Deployment fails
- Check GitHub Actions logs for errors
- Verify FTP credentials in repository secrets
- Ensure FTP server allows connections

### CV not loading
- Check file exists at `public/cv.html`
- Verify build includes the file (check `dist/` after build)
- Check server file permissions

### Build errors
- Run `npm run build` locally first
- Fix any TypeScript or linting errors
- Ensure all dependencies are installed

---

## Support & Resources

- **GitHub Repository**: https://github.com/rhidayatmajid/bio
- **Domain**: rahmat.mitasen.com
- **Framework**: React + Vite
- **CI/CD**: GitHub Actions

---

## Next Steps

1. ✅ Repository configured with correct remote
2. ✅ CI/CD workflow created
3. ✅ README updated
4. ✅ CV added to public folder
5. ⏳ **Push to GitHub** to trigger first deployment
6. ⏳ **Configure GitHub Secrets** for FTP access
7. ⏳ **Verify deployment** at rahmat.mitasen.com

---

Good luck with your deployment! 🚀
