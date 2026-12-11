# The Aurelian – Hotel Website (React + Vite)

A premium, responsive, configurable hotel website. All hotel content (name, rooms, prices, photos,
facilities, policies, contact details) lives in **one file**, so the site can be reused for any hotel.

> **Demo content:** the hotel name, contact details, prices, photos, policies and sample reviews are
> placeholders. Replace them before going live (see the launch checklist below).

## Features

- Transparent navbar that changes on scroll, mobile menu, smooth scrolling
- Full-screen hero (image slideshow or video), rotating headline, availability bar
- Rooms and suites with image sliders, detail pop-ups and booking/enquiry buttons
- Facilities, special offers, about section, nearby attractions, FAQ
- Filterable photo gallery with full-screen viewer (keyboard and swipe support)
- Booking **enquiry** form with an indicative price estimate, plus WhatsApp and phone buttons
- Contact form, OpenStreetMap map, floating WhatsApp button
- SEO: per-page title/description/canonical/Open Graph, `Hotel` and `FAQPage` structured data
- Accessible: skip link, keyboard-friendly dialogs, `prefers-reduced-motion` support

### No fake bookings
The site has no booking engine or payment system, so it **never** shows a confirmed reservation or a
successful payment.
- Without a form endpoint, the visitor gets pre-filled **WhatsApp** and **email** buttons.
- With `formEndpoint` set, the form POSTs JSON and shows "received – not a confirmed booking"
  only if the server answers OK.
- The price shown in the form is an indicative estimate (nights × starting rate).

## Tech stack

React 18 · React Router 6 · Vite 5 · plain CSS (no UI framework)

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build locally
```

## Project structure

```
Hotel_Management/
├── index.html               page shell + fonts
├── netlify.toml             Netlify build settings, redirects, headers
├── vite.config.js
├── public/
│   └── _redirects           SPA fallback for Netlify
└── src/
    ├── main.jsx             app entry (router + styles)
    ├── App.jsx              routes and global layout
    ├── config/hotel.js      ← ALL hotel content lives here
    ├── pages/
    │   ├── Home.jsx         hero, featured rooms, facilities, offers, about, reviews
    │   ├── RoomsBooking.jsx rooms, attractions, gallery, FAQ, booking enquiry, contact
    │   └── NotFound.jsx
    ├── components/          Hero, RoomList, Slider, Gallery, BookingSection, Contact,
    │                        Sections, Layout (nav/footer), Seo, Icon, ui helpers
    ├── lib/                 utils (images, dates, enquiry submit, JSON-LD), BookingContext
    └── styles/main.css      full design system; colours and fonts in :root at the top
```

## Customising for a hotel

Edit **`src/config/hotel.js`**:

| What | Where in the file |
| --- | --- |
| Name, tagline, city, currency, site URL, description | Identity |
| Phone, WhatsApp number, email, address, map coordinates, hours | `contact` |
| Social links (icons appear only when a URL is set) | `social` |
| Hero text, rotating phrases, background images or video | `hero` |
| Room categories, prices, size, capacity, amenities, photos | `rooms` |
| Facilities (icon keys: pool, restaurant, wifi, parking, roomservice, conference, garden, spa, gym, ac, laundry, shuttle, power) | `facilities` |
| Offers, story and USPs, gallery, attractions, FAQs, policies | `offers`, `about`, `gallery`, `attractions`, `faqs`, `policies` |
| Real reviews and rating | `reviews`, `rating` |
| Hide the demo ribbon | `demoMode: false` |

**Colours and fonts:** change the variables at the top of `src/styles/main.css` (`--ink`, `--brass`,
`--ivory`, `--serif`, `--sans`, …) and the Google Fonts link in `index.html`.

**Photos:** each image can be an Unsplash photo ID (used for the demo), a full URL, or a local file in
`public/`, for example `/images/rooms/deluxe-1.jpg`. Use compressed WebP/JPG: about 1600 px wide for the
hero and 1100 px for rooms.

**Hero video:** set `hero.video` to an `.mp4` path (muted loop). Leave empty to use the image slideshow.

**Direct form submission:** create an endpoint (e.g. Formspree or Getform) and paste its URL into
`formEndpoint`. Netlify Forms are not set up for this React app.

## Deploying to Netlify

1. Push the repository to GitHub.
2. In Netlify: **Add new site → Import an existing project → GitHub** and pick the repo.
3. Settings are read from `netlify.toml` (build command `npm run build`, publish directory `dist`).
4. Deploy. Every push to `main` redeploys automatically.
5. Optional: add a custom domain under **Domain management**.

Direct links such as `/rooms-and-booking` work after a refresh thanks to the redirect in `netlify.toml`
and `public/_redirects`.

## Launch checklist

- [ ] Replace phone, WhatsApp number (country code, no `+`), email, address and map coordinates
- [ ] Replace every `[PLACEHOLDER]` (story, policies, distances, FAQs, offers, tagline)
- [ ] Confirm that the facilities list matches what the hotel really has
- [ ] Replace sample reviews with real, verifiable ones (`verified: true`, add `source`); fill `rating`
      only when it matches a real platform rating
- [ ] Replace the demo photos with the hotel's own images
- [ ] Set `siteUrl` to the real domain and `demoMode` to `false`
- [ ] Set `formEndpoint` if you want enquiries delivered directly
- [ ] Add a privacy policy page if you collect data through a form endpoint
- [ ] Add `public/robots.txt` and `sitemap.xml` once the domain is known
- [ ] Claim the Google Business Profile and submit the site in Google Search Console

## License

Private project. Add a license before sharing publicly.
