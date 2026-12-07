# GAME ZONE 🎮

**Play. Explore. Compete.**

A multi-page neon-themed gaming portal built with **HTML5, CSS3, and Vanilla JavaScript**. GAME ZONE showcases curated game divisions, featured titles, an interactive visual gallery, light/dark theme switching, site-wide search, and client-side validated authentication and contact forms.

---

## ✨ Features

- **Multi-Page Navigation & Responsive Menu**
  - Sticky header with active page states, mobile hamburger drawer (`#nav-toggle-btn`), and keyboard/outside-click dismissal.
- **Light / Dark Theme Switcher**
  - Cyberpunk dark theme by default with a light mode toggle (`#theme-toggle`) persisted in `localStorage` (`gz-theme`).
- **Site-Wide Search Modal**
  - Instant search across games, divisions, gallery items, and pages with category filter chips (`All`, `Games`, `Divisions`, `Gallery`, `Pages & Support`) and keyboard shortcuts (`Ctrl+K` / `Cmd+K` or `/`).
- **Interactive Gallery Slider & Lightbox**
  - Auto-playing image carousel (`4.5s` interval) with play/pause, slide dots, prev/next controls, and a full-screen lightbox modal supporting keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Client-Side Form Validation (`auth.js` & `script.js`)**
  - **Login (`login.html`)**: Validates username/email and password (6+ characters) with password visibility toggle.
  - **Registration (`register.html`)**: Validates full name, username (`3–20` alphanumeric/underscore chars), email, mobile number (`10–15` digits), password complexity (`8+` chars with uppercase, lowercase, and number) + live strength meter, confirm password match, date of birth (minimum age `13`), favorite game category, gender, and terms acceptance.
  - **Contact (`contact.html`)**: Validates full name, email, mobile number, subject (`3+` chars), and message (`10+` chars) with live field feedback.
- **Custom SVG Artwork**
  - Includes 12 custom `.svg` illustrations for featured games and gaming setups inside `images/`.

> **Note:** All authentication and contact forms run purely on the client side for demonstration and web development project purposes—no backend server or database is connected.

---

## 📄 Pages Overview

| Page | File | Description |
| :--- | :--- | :--- |
| **Home** | `index.html` / `home.html` | Hero landing section, quick stats (`500+` Top Titles, `5` Divisions, `Zero Lag` Updates, `Weekly` Tournaments), and CTA buttons. |
| **About** | `about.html` | Platform overview, mission checklist, and 4 highlight cards. |
| **Divisions** | `divisions.html` | 5 curated gaming genres: **Action**, **Racing**, **Sports**, **Adventure**, and **Strategy**. |
| **Games** | `games.html` | Featured game cards (*Grand Theft Auto*, *Minecraft*, *PUBG: Battlegrounds*, *Need for Speed*, *EA Sports FC / FIFA*, *Call of Duty*). |
| **Gallery** | `gallery.html` | Interactive image slider and 6-card grid with lightbox preview (*RGB Battlestation*, *Next-Gen Controller*, *Esports Arena*, *Sim Racing Cockpit*, *Cyber Warrior*, *Console Lounge*). |
| **Contact** | `contact.html` | Support info card and validated contact form. |
| **Login** | `login.html` | Gamer sign-in page with password visibility toggle and validation. |
| **Register** | `register.html` | Gamer registration page with live password strength meter and field validation. |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic multi-page structure
- **CSS3** — Custom properties (design tokens), neon glow effects, responsive grids, and light/dark theme styling (`style.css`)
- **JavaScript (ES6+)** — DOM interactivity, search catalog, slider/lightbox, theme persistence, and form validation (`script.js`, `auth.js`)
- **Google Fonts** — `Orbitron` (headings) and `Rajdhani` (body text)
- **SVG** — Lightweight vector graphics for game cards and gallery showcases

---

## 📁 Project Structure

```text
GAME ZONE/
├── index.html               # Entry landing page
├── home.html                # Home page
├── about.html               # About section page
├── divisions.html           # Game divisions / genres page
├── games.html               # Featured games catalog
├── gallery.html             # Interactive slider & gallery grid
├── contact.html             # Contact info & validated form
├── login.html               # User login page
├── register.html            # User registration page
├── style.css                # Global styles, neon theme & responsive layout
├── script.js                # Theme toggle, nav, contact validation, slider/lightbox & search
├── auth.js                  # Login & registration validation + password strength meter
├── README.md                # Project documentation
└── images/                  # SVG illustrations for games & gallery
    ├── battlestation.svg
    ├── call-of-duty.svg
    ├── console-lounge.svg
    ├── controller.svg
    ├── cyber-warrior.svg
    ├── esports.svg
    ├── fifa.svg
    ├── gta.svg
    ├── minecraft.svg
    ├── need-for-speed.svg
    ├── pubg.svg
    └── racing-cockpit.svg
```

---

## 🚀 Getting Started

No build tools or package installations are required.

### Option 1: Open Directly
1. Clone or download this repository.
2. Open `index.html` in any modern web browser.

### Option 2: Run with a Local Server
Serving the files over HTTP ensures smooth navigation and font loading:

```bash
# Using Python
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser (or use the **Live Server** extension in VS Code).

---

## 📤 Uploading to GitHub

To push this project to a new GitHub repository:

```bash
git init
git add .
git commit -m "Add GAME ZONE website files and README"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

---

## 📝 License

This project is open for educational and personal portfolio use.
