# New Component Guide

1. Add styles in the appropriate `css/component-*.css` file using tokens from `css/base-tokens.css`.
2. Ensure hover, `:focus-visible`, `:active`, and `:disabled` states are styled.
3. Respect `@media (prefers-reduced-motion: reduce)` for any animations.
4. Test in both light and dark themes (`data-theme="dark"`).
