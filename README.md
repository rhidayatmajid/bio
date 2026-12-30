# Rahmat Hidayat Majid — Bio & Portfolio

> Principal System Analyst & E-Government Enterprise Architect. Interactive portfolio and professional CV.

**Live Website:** [rahmat.mitasen.com](https://rahmat.mitasen.com/)

---

## Overview

This repository powers the professional portfolio and CV of **Rahmat Hidayat Majid** — Principal System Analyst & E-Government Enterprise Architect specializing in:

- Enterprise Architecture & System Design
- E-Government Digital Transformation
- SPBE Interoperability & Single Sign-On
- Business Process Re-engineering
- Full-Stack Development

---

## Key Projects

### Ekosistem Digital Kabupaten Aceh Jaya (2024-2026)

**Role**: Tenaga Ahli Teknologi (System Analyst & Lead Architect) — Diskominsa Kab. Aceh Jaya

#### SAJAN Superapp
- Smart Aceh Jaya Terdepan — integrated public service superapp
- Mobile apps (Android & iOS) + Web Portal
- Features: Public complaints (SAJAN Lapor), digital village administration, commodity prices, public data integration

#### SIGOE SSO
- Single Sign-On & Centralized Identity Provider
- OAuth2/OIDC implementation for unified authentication across all government applications
- Role-Based Access Control (RBAC) for ASN and public services

#### TAJAGA
- Performance monitoring and evaluation system
- Key Performance Indicators (IKU) tracking
- Multi-level validation workflow

#### MEUPAKAT
- Digital collaboration and deliberation platform
- Integration with village financial data (Siskeudes & Siswaskeudes)
- SQL Server Management Studio database governance

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript 5, Vite 5, Tailwind CSS 3 |
| **Backend & Integration** | Laravel, CodeIgniter 4, Node.js, REST API |
| **Mobile** | Flutter (Android & iOS) |
| **Database** | MySQL, PostgreSQL, SQL Server (SSMS) |
| **Identity & Auth** | OAuth2, OIDC, Single Sign-On |
| **Architecture** | Microservices, API Gateway, SPBE Interoperability |

---

## Local Development

### Prerequisites

- **Node.js**: `18.x` or higher
- **Package Manager**: `npm`

### Setup

1. **Clone & install:**
   ```bash
   git clone https://github.com/rhidayatmajid/bio.git
   cd bio
   npm install
   ```

2. **Configure environment variables (optional):**
   Create a `.env` file:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:8080](http://localhost:8080).

### Available Scripts

| Command | Action |
|---|---|
| `npm run dev` | Starts Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint (zero warnings) |

---

## Deployment

### Automated CI/CD to rahmat.mitasen.com

This project uses GitHub Actions for automated deployment:

1. Push to `main` branch triggers the build
2. Project builds and generates static assets
3. Deploys to rahmat.mitasen.com via FTP

### Required GitHub Secrets

Configure these in your repository settings (Settings → Secrets and variables → Actions):

- `FTP_SERVER`: Your FTP server address (e.g., `ftp.mitasen.com`)
- `FTP_USERNAME`: FTP username
- `FTP_PASSWORD`: FTP password
- `VITE_SUPABASE_URL`: (Optional) Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY`: (Optional) Supabase publishable key

### Manual Deployment

```bash
npm run build
# Upload contents of dist/ to your server
```

---

## Project Structure

```text
.
├── .github/workflows/     # CI/CD configuration
├── public/                # Static assets
│   └── cv.html           # Professional CV (standalone)
├── src/
│   ├── components/       # React components
│   ├── pages/           # Page components
│   ├── data/            # Static content
│   └── integrations/    # Third-party services
└── docs/                # Documentation
```

---

## Professional Experience

- **Tenaga Ahli Teknologi** (System Analyst & Lead Architect) — Diskominsa Kab. Aceh Jaya (2024-2026)
- **Founder & Principal Product Architect** — Mitasen.com (2026-Present)
- **Freelance Full-Stack Software Engineer** — Scale AI / Outlier (2026)
- **IT Consultant** — Gugus Tugas Reforma Agraria, Kanwil ATR/BPN Provinsi Aceh (2022-2023)
- **Startup Incubator Manager** — Universitas Malikussaleh (2017-2020)

---

## Contact

- **Website**: [mitasen.com](https://mitasen.com)
- **Location**: Banda Aceh / Calang, Aceh Jaya, Indonesia
- **Google Scholar**: [Research Profile](https://scholar.google.com/scholar?q=Rahmat+Hidayat+Majid)

---

## Credits

This portfolio is built on the foundation of [macOS Portfolio](https://github.com/R0shish/macos-styled-portfolio) by Roshish Shrestha, extended with custom features and professional CV integration.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

© 2026 Rahmat Hidayat Majid. All rights reserved.
