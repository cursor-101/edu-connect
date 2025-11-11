# Common Components Directory

This directory is for small, generic, and highly reusable UI components that are purely presentational. These components should not contain any business logic and should be usable in any part of the application.

## Component Examples

-   `Button.js`: A customizable button component.
-   `Input.js`: A styled input field for forms.
-   `Modal.js`: A generic modal/dialog component.
-   `Spinner.js`: A loading indicator.
-   `Card.js`: A container with a border and shadow for wrapping content.
-   `Avatar.js`: A component to display a user's profile picture or initials.

## Implementation Guide

-   **Presentational Only**: These components should get all their data and callbacks via `props`. They should not have their own complex state or make API calls.
-   **Customization via Props**: Design components to be flexible. For example, a `Button` could accept `variant` (`primary`, `secondary`), `size` (`small`, `large`), and `disabled` props.
-   **Styling**: Use a consistent styling approach (e.g., CSS Modules, styled-components) that encapsulates styles within the component.
-   **Prop-Types**: Use `PropTypes` or TypeScript to document and validate the expected props for each component.

### Example (`Spinner.js`)

```javascript
import React from 'react';
import './Spinner.css'; // Assuming a simple CSS file for animation

const Spinner = () => {
  return <div className="spinner"></div>;
};

export default Spinner;
```
