# NS Rao Guruji: Website

The official website of **Pandith NS Rao Guruji**, Vedic astrologer, Raichur, Karnataka.
Live address: **https://pandithnsraoguruji.com**

It is a simple website made of plain files (HTML, CSS and JavaScript).
There is no database, no login and no WordPress, so there is very little for hackers to attack.

---

## 1. What is in this folder

```
NS-Rao-Guruji-Website/
│
├── index.html          ← the main page (everything visitors see)
├── privacy.html        ← privacy policy + astrology disclaimer
├── 404.html            ← "page not found" page
│
├── assets/
│   ├── css/style.css   ← all colours, fonts and layout (desktop + mobile)
│   ├── js/main.js      ← language switch, mobile menu, photo viewer, WhatsApp buttons
│   └── img/            ← logo, Guruji photos, problem photos, zodiac wheel
│
├── CNAME               ← tells GitHub Pages our domain: pandithnsraoguruji.com
├── .nojekyll           ← tells GitHub Pages to publish the files exactly as they are
├── .htaccess           ← security rules, used only if the site moves to Hostinger hosting
├── .well-known/security.txt ← where to report a security problem
├── robots.txt          ← rules for Google and other search engines
└── sitemap.xml         ← list of pages for Google
```

## 2. The main page, top to bottom (`index.html`)

| Section | What it shows |
|---|---|
| Top bar | Phone number, "॥ ॐ श्री गणेशाय नमः ॥", email |
| Header | NS Guruji logo, menu, language buttons (English / ಕನ್ನಡ / తెలుగు), Call Now |
| Hero | Guruji's photo in front of a turning gold zodiac wheel, Call and WhatsApp buttons |
| Problem strip | Moving band of problems, each with a small photo |
| Problems | 9 photo cards (love, marriage, family, job, business, money, children, health). Tapping a card opens WhatsApp with that problem already written. |
| About | Who Guruji is + Govt. MSME (Udyam) registration |
| Services | 8 services (horoscope, matching, Vastu, pooja and others) |
| Rashi | 12 rashi tiles. Tapping one opens WhatsApp with the rashi name. |
| Steps | How a consultation works (3 steps) |
| Gallery | Photos of Guruji and the pooja room (tap to enlarge) |
| Contact | Phone, email, address, Google map, WhatsApp enquiry form |
| Footer | Address, links, disclaimer |

## 3. How to change things

- **Change English text:** open `index.html` and edit the words.
- **Change Kannada or Telugu text:** open `assets/js/main.js`.
  The `kn: { ... }` block is Kannada and the `te: { ... }` block is Telugu.
  Every line has a name (for example `heroTag`) that matches `data-i18n="heroTag"` in `index.html`.
- **Change the phone number:** search for `8867239615` in `index.html` and `main.js` and replace every match.
- **Change a photo:** put the new photo in `assets/img/` with the same file name (WebP format is best).
- **Change colours:** the main colours are at the top of `assets/css/style.css` (the `:root` block).

After a change, upload the changed file to GitHub (see section 5) and the live site updates in about one minute.

## 4. Security (protection) already in place

- **HTTPS only:** the site always opens with the padlock (GitHub "Enforce HTTPS" is on).
- **Content-Security-Policy:** only this website's own scripts can run, so injected or hacked code is blocked.
- **Clickjacking protection:** other websites can not show this site inside a hidden frame.
- **No forms that send data to a server:** the enquiry form only opens WhatsApp, and nothing is stored on the website.
- **No cookies, no tracking, no database, no admin login:** there is nothing to steal or break into.
- **Photos have no location (GPS) data.**
- **Safe links:** all WhatsApp and outside links open with `noopener noreferrer`.
- `.htaccess` holds extra server rules (security headers, hotlink protection, bot blocking) in case the site is ever moved to Hostinger hosting.

**Account protection** (the owner should keep these on):
- GitHub account: strong password + **two-factor authentication (2FA)**.
- Hostinger account: strong password + **2FA**.
- Hostinger → Domains → pandithnsraoguruji.com: **Domain lock ON**, **WHOIS privacy ON**, auto-renew ON.

## 5. How the site is hosted

- **Domain:** bought at Hostinger (pandithnsraoguruji.com).
- **Hosting:** GitHub Pages (free), from this folder.
- **DNS at Hostinger:**

| Type | Name | Points to |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | (GitHub user name).github.io |

## 6. Business details used on the site

From the Udyam certificate:
- UDYAM-KR-23-0059228
- Door No. 5, Nijalingappa Colony, Near ATM Circle, Raichur 584101
- +91 88672 39615
- nsraoguruji@gmail.com

Problem-card photos are from Pexels (free Pexels licence, no credit needed).
