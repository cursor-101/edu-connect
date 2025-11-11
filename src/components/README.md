# Components Directory

This directory contains all the reusable React components of the application.

## Subdirectories

-   `common/`: For small, highly reusable, presentational components that are used throughout the app (e.g., `Button`, `Input`, `Modal`, `Spinner`). These components should be generic and not tied to any specific feature's business logic.

-   `layout/`: For major UI structure components like `Navbar`, `Footer`, `Sidebar`, and `PageLayout`. These define the overall look and feel of the application's pages.

-   **Feature-Specific Directories** (e.g., `auth/`, `course/`, `community/`): For components that are specific to a particular feature. For example, `course/` might contain `CourseCard`, `CourseList`, and `CourseDetails`.

## Implementation Guide

-   **Component Structure**: Each component should be in its own file (e.g., `Button.js`). For more complex components, consider creating a folder for the component that includes its styles and tests (e.g., `Button/index.js`, `Button/style.css`).
-   **Props**: Components should be designed to be configurable via `props`. Use `PropTypes` or TypeScript for type-checking props.
-   **Presentational vs. Container**: Strive to keep components in this directory as "presentational" as possible. They should receive data and callbacks via props. More complex state management and data fetching should be handled by parent components (often in the `pages/` directory) or hooks.

### Example (`common/Button.js`)

```javascript
import React from 'react';
import PropTypes from 'prop-types';

const Button = ({ onClick, children, type = 'button', variant = 'primary' }) => {
  return (
    <button onClick={onClick} type={type} className={`btn btn-${variant}`}>
      {children}
    </button>
  );
};

Button.propTypes = {
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  type: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'secondary']),
};

export default Button;

```
