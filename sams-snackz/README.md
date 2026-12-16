# Sam's Snackz

A mobile-first static storefront built with HTML, CSS and vanilla JavaScript. Customers browse snacks and refreshments, build a cart, enter delivery details and hand the order to Sam's Snackz through a prefilled WhatsApp message.

## Project structure

```text
sams-snackz/
├── index.html
├── menu.html
├── cart.html
├── order.html
├── track.html
├── privacy.html
├── assets/
│   ├── css/style.css
│   ├── css/fonts.css
│   ├── js/{config,products,store,common,carousel,menu,cart,order,track,festive}.js
│   ├── icons/whatsapp.svg
│   ├── fonts/
│   └── images/{logo,hero,snacks,drinks,festive}/
├── ASSUMPTIONS.md
├── .env.example
└── tests/STEP21-TEST-REPORT.md
```

## Preview locally in Termux

```sh
pkg update && pkg upgrade
pkg install git python
termux-setup-storage
cd sams-snackz
python -m http.server 8000
```

Open `http://127.0.0.1:8000` in your browser.

## Configure the catalogue

Edit `assets/js/products.js`. The catalogue now includes **Buns** and **Zobo Drink**, using supplied product photographs. Prices are intentionally `0` and `available: false` because confirmed prices were not supplied. Before accepting orders, enter the correct price and set `available: true`. Keep product IDs unique.

Place product photos in `assets/images/snacks/` or `assets/images/drinks/`, preferably compressed WebP under 200 KB, and update the matching image path.

## Images

The homepage carousel and product cards already use optimized WebP photographs supplied for Buns and Zobo. The transparent full logo is installed in the shared header and footer. The logo is kept in its supplied colours and proportions.

## Fonts

Add licensed Baloo 2 and Nunito WOFF2 files to `assets/fonts/`, then update `assets/css/fonts.css` with local `src:url(...)` declarations. Until then, the page uses installed local fonts and system fallbacks; no remote font service is required.

## WhatsApp

The number is configured in `assets/js/config.js` and the floating chat link in the shared HTML shell. Confirm the business number before launch. Customers must press Send in WhatsApp.

## GitHub

Create an empty repository under the owner's account, then run:

```sh
git init
git add .
git commit -m "First version of Sam's Snackz"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sams-snackz.git
git push -u origin main
```

For later updates:

```sh
git add .
git commit -m "Update Sam's Snackz"
git push
```

## Vercel deployment

Import the GitHub repository into Vercel, select **Other** as the framework, keep the project root as the root directory and deploy. This is a static HTML/CSS/JS project; no build command or output directory is required.

**Commercial hosting note:** the Vercel Hobby plan is restricted to non-commercial personal use. Because this is a selling business, choose a plan/host whose terms permit commercial use (for Vercel, evaluate Pro) before launch.

## Important limitations

- No account system, online payment or database is included.
- Cart and consent persistence use browser storage.
- The Track My Order page sends an enquiry to WhatsApp; it cannot query live order status because no server-side order database exists.
- Product availability/prices are sample placeholders until the owner supplies the real catalogue.
- Privacy Policy text is a basic project disclosure, not legal advice; owner should review it before launch.
