# Namma Virundhu — Traditional Tamil Nadu QR Menu

A mobile-first digital restaurant QR ordering experience with **English / தமிழ் (Tamil)** language switching, live 4-stage delivery tracking on the menu, table selection (`?table=4`), veg-only filtering, cart management, checkout options (UPI QR, Card, Cash), and printable GST invoice generation.

## Project Structure

```text
namma-virundhu-qr-menu/
├── index.html            # Application layout & modals
├── css/
│   └── styles.css        # Custom animations, kolam pattern & print styles
├── js/
│   ├── tailwind-config.js# Custom theme colors & font families
│   ├── i18n.js           # English & Tamil UI translations and delivery stages
│   ├── menu-data.js      # Traditional Tamil Nadu dishes & categories
│   └── app.js            # State management, cart, live tracker & billing logic
└── README.md             # Project documentation
```

## Running Locally

Because the project uses standard static HTML, CSS, and JavaScript, you can run it with any local static server (such as VS Code Live Server or Python):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/?table=4` in your browser.
