# EnterNet

A Netflix-style streaming front end built with plain HTML, CSS and vanilla JavaScript — no build step, no framework, no backend. Browse a small film catalogue, open a title, watch the sample clip, and manage a demo account, history and settings.

Live demo: **https://bhavesh189.github.io/EnterNet/home.html**

## What it does

- **Sign-in page** (`index.html`): username/password form with a "remember me" option. Only the username is remembered (in `localStorage`); the password is never stored. A public demo account is shown on the page, and "Create a demo account" fills it in with one click. Failed sign-ins show an inline error instead of an alert.
- **Home page** (`home.html`): "EnterNet" branding, a featured-title carousel, live search across titles and genres, and scrolling rows ("Top picks for you", "Hollywood", "Indian cinema"). Every card links to the watch page for that title. A hamburger drawer replaces the top nav on mobile.
- **Watch page** (`watch.html`): an HTML5 video player that plays the 30-second sample clip, with the title, year, genre and synopsis loaded from the `?title=` parameter, plus a "More like this" grid. If "Autoplay next title" is enabled in Settings, the next catalogue title starts when the clip ends.
- **History page** (`history.html`): previously watched titles with watched-on dates. Each row links back to its watch page, and "Clear history" empties the list (remembered in `localStorage`).
- **Account page** (`account.html`): a demo profile card (avatar, name, plan, member details) with working sign-out.
- **Settings page** (`setting.html`): real, persisted preferences — autoplay next title, reduce motion (pauses the home carousel), clear watch history, and sign out. Preferences live in `localStorage` under `enternet.settings` and are honoured by the home and watch pages.

## Design

One coherent cinema identity throughout: warm near-black backgrounds, warm-white text, and a single marquee-gold accent (`#e8b64c`). No gradients-as-decoration, no clashing per-page colour schemes — the same navigation, type scale and card language on every page.

## Tech stack

- HTML5, CSS3, vanilla JavaScript — no build step, no frameworks
- HTML5, CSS3, vanilla JavaScript — no build step, no frameworks, no icon font dependency (navigation and search icons are inline SVG / text glyphs)

## Project structure

```
EnterNet/
├── index.html      # Sign-in page (entry point)
├── home.html       # Home / browse page
├── watch.html      # Video player page
├── history.html    # Watch history page
├── account.html    # User profile page
├── setting.html    # Settings page (preferences, data, sign out)
├── s.js            # Sign-in logic (demo credentials, inline errors)
├── home.js         # Mobile nav, live search, saved preferences
├── watch.js        # Mobile nav, title catalogue, autoplay-next
├── history.js      # Mobile nav, clear-history
├── account.js      # Animated grid background, sign-out
├── setting.js      # Settings toggles + persistence
├── st.css          # Sign-in page styles
├── s.css           # Home page styles
├── watch.css       # Watch page styles
├── history.css     # History page styles
├── account.css     # Account page styles
├── setting.css     # Settings page styles
├── sample-30s.mp4  # Demo video played on the watch page
├── bhavesh.jpg     # Demo profile photo
└── *.jpg           # Movie poster art (b, l, p, t, y, movies1)
```

## Run it locally

There is no build step and no server required — just open `index.html` in a browser. For the smoothest experience (video + relative links), serve the folder with any static server, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000/index.html` and sign in with the demo account:

- Username: `bhavesh`
- Password: `demonking`

## Notes

- This is a front-end-only demo project: there is no backend, database, or real authentication. The sign-in accepts only the demo credentials above, and everything else is static placeholder content.
- Poster artwork belongs to the respective film studios and is used here as demo placeholder art. The catalogue plays a single 30-second sample clip for every title.
