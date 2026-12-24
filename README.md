# Ghana Institution of Engineering (GhIE) — USTED Student Chapter Platform

Website for the **Ghana Institution of Engineering (GhIE) Student Chapter** at **the University of Skills Training and Entrepreneurial Development (USTED)**.

---

## 🚀 Quick Start & Collaborator Onboarding

Setting up your development environment is automated. Clone the repository and run the setup script for your OS:

### 🪟 Windows (PowerShell)
```powershell
.\setup.ps1
```

### 🍏 macOS / 🐧 Linux / 🪟 WSL (Bash)
```bash
chmod +x setup.sh
./setup.sh
```

*(The script automatically verifies Node.js/npm, creates `.env.local`, installs all dependencies via `npm install`, and launches the Next.js development server on `http://localhost:3000`.)*

---

## 🛠 Manual Installation

If you prefer installing dependencies manually:

```bash
# 1. Clone the repository
git clone https://github.com/Anapey01/GSIE.git
cd GSIE

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## ⚡ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) (preloader only)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🎨 Design System & Human UI/UX Directives

All collaborators must strictly follow the Human UI/UX Rules (`.gemini/rules/human-ui-ux.md`):
- **Zero Decorative Icon Clutter**: Avoid prefixing menu items or badges with unnecessary icons.
- **Pure Typography**: Prioritize clean typographic hierarchy over colored pills/sausages.
- **Official Brand Colors**:
  - **GhIE Cyan**: `#00a2e8`
  - **Executive Navy**: `#0c2340`
  - **Clean Canvas**: `#ffffff` & `#f8fafc`

---

## Editing content

Executives, news, events, contact details and the membership link all live in `lib/site.js`. Empty fields stay hidden on the site. Past events disappear on their own.

Once the members' portal is connected (see `.env.example`), news and events come from there instead, and the copies in `lib/site.js` are only a backup.

---

## 📁 Repository Structure

```
├── app/
│   ├── layout.js            # Fonts and page metadata
│   ├── page.js              # Home page composition
│   ├── not-found.js         # 404 page
│   └── globals.css          # Shared styles and preloader CSS
├── components/
│   ├── Preloader.jsx        # Loading animation
│   └── figma/               # Header, footer and each page section
├── lib/
│   └── site.js              # All editable content
├── public/images/           # Logos and photos
├── setup.ps1                # Windows setup script
└── setup.sh                 # Linux/macOS setup script
```

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Commit your changes: `git commit -m "feat: description of change"`
3. Push to origin: `git push origin feature/your-feature-name`
4. Open a Pull Request on [https://github.com/Anapey01/GSIE.git](https://github.com/Anapey01/GSIE.git)
