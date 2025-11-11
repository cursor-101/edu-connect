# Styles Directory

This directory holds global and shared stylesheets.

## Files

-   `main.css`: The primary global stylesheet. It should be used for:
    -   CSS resets (e.g., `box-sizing: border-box`).
    -   Defining CSS variables for themes (colors, fonts, spacing).
    -   Global typography styles (e.g., `body`, `h1`, `p`).
    -   Base styles for HTML elements.

## Implementation Guide

-   **Avoid Component Styles**: Do not put styles for specific components in here. Use CSS-in-JS, CSS Modules, or co-located CSS files for component-specific styling.
-   **Import Once**: This global stylesheet should be imported only once in the application's entry point (`src/index.js` or `src/App.js`).

### Example (`main.css` with CSS Variables)

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --font-family: 'Arial', sans-serif;
  --spacing-unit: 8px;
}

body {
  margin: 0;
  font-family: var(--font-family);
  line-height: 1.6;
}

h1, h2, h3 {
  color: var(--primary-color);
}
```
