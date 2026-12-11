<div align="center">

<img src="assets/images/logo.jpg" alt="The Cut Loft logo" width="220">

# THE CUT LOFT
### Unisex Salon · Sharp cuts. Clean style.

![HTML5](https://img.shields.io/badge/HTML5-0D0D0D?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1A1A1A?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-111111?style=for-the-badge&logo=javascript&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![WhatsApp](https://img.shields.io/badge/Book_via-WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)

A sleek **black & white** website for a modern salon, with a cinematic scissor-cut intro and one-tap WhatsApp booking.

</div>

---

## ✨ Features

| | |
|---|---|
| ✂️ **Scissor-cut intro** | A loading screen with a **Let's CUT** button. The scissors snip across the screen, which splits open to reveal the site. |
| 💬 **WhatsApp only** | No payment gateway, no booking forms. Every button opens WhatsApp with a pre-filled message. |
| 💈 **Services & pricing** | Photo cards for each service, plus a clean price list. |
| 🖼️ **Gallery** | A monochrome showcase of the salon. |
| 📍 **Map & contact** | Embedded Google Map, directions, phone and opening hours. |
| 📱 **Mobile first** | Responsive layout with a floating **glassmorphism bottom nav** on phones. |
| ♿ **Accessible** | Respects `prefers-reduced-motion`, with semantic HTML. |

## 💰 Price List

| Service | Price |
|---|---|
| Hair Cut | Rs 700 |
| Beard | Rs 500 |
| Black Colour | Rs 700 |
| School Cut | Rs 400 |
| Shape Cut | Rs 500 |
| Cleanup | Rs 1500 |

🕘 **Open daily, 9:00 AM – 8:00 PM** · Walk-ins welcome · Hygienic & professional service
📞 **070 511 9009**

## 🎨 Colour Theme

| Token | Colour |
|---|---|
| `--bg-dark` | ![#0D0D0D](https://placehold.co/16x16/0D0D0D/0D0D0D.png) `#0D0D0D` |
| `--bg-dark-elevated` | ![#1A1A1A](https://placehold.co/16x16/1A1A1A/1A1A1A.png) `#1A1A1A` |
| `--bg-light` | ![#FFFFFF](https://placehold.co/16x16/FFFFFF/FFFFFF.png) `#FFFFFF` |
| `--bg-light-subtle` | ![#F5F5F5](https://placehold.co/16x16/F5F5F5/F5F5F5.png) `#F5F5F5` |
| `--text-muted-dark` | ![#A3A3A3](https://placehold.co/16x16/A3A3A3/A3A3A3.png) `#A3A3A3` |
| `--border-dark` | ![#2E2E2E](https://placehold.co/16x16/2E2E2E/2E2E2E.png) `#2E2E2E` |

## 🗂️ Project Structure

```
├── index.html          # All sections of the site
├── css/style.css       # Theme, layout, animations
├── js/main.js          # Intro cut animation, WhatsApp links, nav
├── assets/images/      # Logo + B&W photos (swap freely, keep filenames)
├── vercel.json         # Vercel config
├── AGENT.md            # Guidelines for AI agents / contributors
└── README.md
```

## 🚀 Run Locally

No build step is needed.

```bash
npx serve .
# open http://localhost:3000
```

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Set **Framework Preset** to **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**.

Or from the terminal:

```bash
npx vercel --prod
```

## 🖼️ Changing Images

Replace the files in `assets/images/` and keep the same filenames: `loading-bg.jpg`, `hero.jpg`, `haircut.jpg`, `beard.jpg`, `colour.jpg`, `cleanup.jpg`, `tools.jpg`. Use black & white photos to keep the theme. Replace `logo.jpg` and `logo-white.png` (white logo on a transparent background) to change the logo.

## ⚙️ Customising

- **WhatsApp number:** edit `WA_NUMBER` in `js/main.js` and the `tel:` links in `index.html`.
- **Map location:** edit the iframe `src` in the `#location` section of `index.html`.
- **Accent colour:** uncomment `--accent` in `css/style.css`.

---

<div align="center">

**© The Cut Loft** · Made with ✂️ in Sri Lanka

</div>
