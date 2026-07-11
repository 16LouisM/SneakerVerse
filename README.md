# SneakerVerse 👟

SneakerVerse is a front-end sneaker resell marketplace concept built with plain HTML, CSS, and JavaScript. It showcases a full storefront experience — product browsing, filtering, cart, and account flows — without relying on any framework or backend database.

## Features

- **Product catalog** – 30+ sneakers across Nike, Adidas, Jordan, and other brands, each with an image, price (ZAR), and star rating.
- **Brand filtering** – Filter the collection by brand (All / Nike / Adidas / Jordan / Other) with a single click.
- **Shopping cart** – Add items to a slide-out cart, choose sizes, update quantities, and see a running total.
- **Mock checkout** – A simulated "Buy Now" checkout flow that confirms the order total (no real payment processing).
- **Authentication modal** – Combined login/signup UI supporting both **Customer** and **Employee** login roles (demo/simulated auth, no real backend).
- **Contact form** – Front-end contact form with email validation, backed by an optional PHP handler (`contact.php`) for server-side processing.
- **Informational pages** – About, FAQ, Size Guide, Shipping Policy, Returns & Refunds, Payment Methods, and Track Order pages.
- **Responsive design** – Fully responsive layout with a looping hero background video, smooth scrolling, and animated UI elements.

## Tech Stack

- **HTML5** – Page structure and semantic markup
- **CSS3** – Styling, layout, and responsive design (`style.css`)
- **Vanilla JavaScript** – All interactivity, cart logic, filtering, and auth simulation (`script.js`)
- **PHP** – Optional backend handler for the contact form (`contact.php`)
- **Font Awesome** – Icons (loaded via CDN)

## Project Structure

```
SneakerVerse/
├── index.html              # Homepage — hero, product catalog, about, contact
├── about.html               # About page
├── contact.html              # Contact page
├── contact.php               # PHP handler for contact form submissions
├── faq.html                  # Frequently asked questions
├── payment-methods.html       # Payment methods info
├── returns-refunds.html       # Returns & refunds policy
├── shipping-policy.html       # Shipping policy
├── size-guide.html           # Sneaker size guide
├── track-order.html          # Order tracking page
├── style.css                 # Global styles
├── script.js                  # Product data, cart, filters, auth logic
└── images/
    ├── BackGround.mp4         # Hero section background video
    └── Ultraboost.jpg
```

## Getting Started

This is a static front-end project, so no build step or package manager is required.

### Option 1: Open directly
Simply open `index.html` in your browser.

### Option 2: Run a local server (recommended)
Some features (like the video background and contact form) behave better when served over HTTP rather than the `file://` protocol.

```bash
# Using Python
python3 -m http.server 8000

# Using Node (http-server)
npx http-server .
```

Then visit `http://localhost:8000` in your browser.

### Contact form (optional PHP backend)
To test `contact.php`, run the project through a PHP-enabled server:

```bash
php -S localhost:8000
```

## Notes

- Product data is stored as a static array in `script.js` — there is no real database or API behind it.
- Login/signup and checkout are simulated for demonstration purposes only; no real authentication, payment, or order persistence occurs.
- Product images are pulled from various external URLs for demo purposes.

## License

No license specified. Add a `LICENSE` file if you intend to open-source this project.
