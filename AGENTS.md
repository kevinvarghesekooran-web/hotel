# AGENTS.md — Aurelia Haven

## Purpose
Aurelia Haven is a boutique hotel web application featuring interactive room tours, visual availability calendars, guest booking management, and an admin timeline dashboard.

## Tech Stack
- **Static Frontend:** HTML5, modular CSS (`css/`), and vanilla JavaScript (`js/`).
- **Local Storage State:** Client-side persistence via `js/storage.js` (`localStorage` keys for rooms, bookings, auth, and theme).
- **Next.js App (`my-app/`):** Optional Next.js 16 + Tailwind CSS v4 scaffold.

## Folder Structure
- `index.html`, `rooms.html`, `bookings.html`, `admin.html`, `login.html`, `404.html`: Main pages.
- `css/`: Design tokens (`base-tokens.css`), resets & animations (`base-reset.css`), layout (`layout-shell.css`, `layout-grid.css`), components (`component-*.css`), and page styles (`page-*.css`).
- `js/`: Shared storage/UI helpers (`storage.js`), auth (`auth.js`), rooms (`rooms.js`), bookings (`bookings.js`), admin (`admin.js`), calendar/conflict/pricing/tour/walkthrough modules.
- `assets/`: Media assets (e.g., `walkthrough.mp4`).

## How to Run
Serve the root directory with any static HTTP server:
```bash
python -m http.server 8081 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8081/index.html`.

## Style Rules
- Use CSS custom properties from `css/base-tokens.css` (do not hardcode colors).
- Keep `:focus-visible` outlines visible on all interactive elements.
- Respect `@media (prefers-reduced-motion: reduce)`.
- Use `renderNavbar(activePage)` and shared helpers (`showToast`, `setButtonLoading`, `renderEmptyState`, `renderErrorState`) from `js/storage.js`.

## What Not to Touch
- Do not modify `assets/walkthrough.mp4` or remove existing `localStorage` keys in `js/storage.js` without migrating stored data.
