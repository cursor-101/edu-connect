# Assets Directory

This directory stores all static assets used by the application.

## Subdirectories

-   `images/`: Contains all static images, such as logos, user avatars placeholders, and other graphics. Files can be in formats like SVG, PNG, or JPG.
-   `styles/`: Contains global stylesheets. While most styling should be component-scoped, this is the place for global resets, typography definitions, or theme variables.
    -   `main.css`: A global stylesheet for base styles.

## Implementation Guide

-   **Importing Assets**: In your React components, you can import assets directly. This allows the build tool (like Webpack) to handle them, providing benefits like hashing for cache busting.
-   **Global Styles**: Import `main.css` or other global stylesheets only once in the main `index.js` or `App.js` file to avoid side effects and duplication.

### Example (Importing an image)

```javascript
import React from 'react';
import logo from '../assets/images/logo.png';

const Header = () => {
  return <img src={logo} alt="EduConnect Logo" />;
};

export default Header;
```

### Example (Importing global CSS in `index.js`)

```javascript
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import './assets/styles/main.css'; // Import global styles

ReactDOM.render(<App />, document.getElementById('root'));
```
