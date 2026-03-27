# Haritha Vankayalapati — Portfolio 2025

**Live URL after deploy:** `https://harithav99.github.io`

## 📁 Structure
```
portfolio/
├── index.html       ← Main page (all real data, all links working)
├── css/
│   └── style.css    ← All styles
├── js/
│   └── main.js      ← All interactivity
└── README.md
```

## ✅ What's Working (No Setup Needed)

| Feature | How it works |
|---|---|
| **Email Me** button | Opens Gmail/Outlook with `harithavankayalapati09@gmail.com` |
| **LinkedIn** links | Opens `linkedin.com/in/harithaneha/` |
| **GitHub** links | Opens `github.com/HarithaV99` |
| **WhatsApp Chat** | Opens WhatsApp with `+1 (978) 423-1498` |
| **Phone Call** | Taps to call on mobile |
| **Contact Form** | Opens your email client pre-filled with the message |
| Smooth scrolling | Built-in |
| Mobile responsive | Built-in |
| Scroll animations | Built-in |

---

## 🚀 Deploy to GitHub Pages — Step by Step

### Step 1 — Create Repo
1. Go to [github.com](https://github.com) → click **New repository**
2. Repository name: `HarithaV99.github.io` (exact, case-sensitive)
3. Set to **Public** → click **Create repository**

### Step 2 — Upload Files
**Without terminal:**
1. In your new repo → click **Add file → Upload files**
2. Drag `index.html`, `css/` folder, `js/` folder into the upload area
3. Commit message: `Launch portfolio` → click **Commit changes**

**With Git terminal:**
```bash
cd portfolio
git init
git add .
git commit -m "Launch portfolio"
git remote add origin https://github.com/HarithaV99/HarithaV99.github.io.git
git branch -M main
git push -u origin main
```

### Step 3 — Enable Pages
1. Repo → **Settings** → **Pages** (left sidebar)
2. Source: **Deploy from a branch**
3. Branch: **main** / **root** → click **Save**

### Step 4 — Wait ~2 minutes
Your site goes live at: **https://HarithaV99.github.io**

---

## 📸 Adding Your Photo
1. Save your photo as `assets/haritha.jpg` inside the portfolio folder
2. In `index.html`, find `<div class="av-initials">HV</div>` and add above it:
```html
<img src="assets/haritha.jpg" alt="Haritha Vankayalapati"
     style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:18px;z-index:2;opacity:0.9;" />
```

## 🔗 Add Project GitHub Links
Search for `href="https://github.com/HarithaV99"` in `index.html` — replace the `#` in project link `<a href="#">` with your actual repo URLs.

## 🎨 Change Colors
Open `css/style.css` → find `:root {` at the top → change `--gold: #d4a853;` to any color you like.
