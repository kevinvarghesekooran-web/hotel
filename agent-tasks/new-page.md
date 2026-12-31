# New Page Guide

1. Create `<page>.html` in the root directory.
2. Include `css/base-tokens.css`, `css/base-reset.css`, `css/layout-shell.css`, `css/component-buttons.css`, `css/component-cards.css`, and any page-specific CSS.
3. Add `<header id="navbar" class="navbar"></header>` and call `renderNavbar('<page>')` after loading `js/storage.js`.
4. Add `<meta name="description" ...>` and a descriptive `<title>`.
5. Verify keyboard navigation (`:focus-visible`), dark mode, and responsive layout at 360px, 768px, and 1280px.
