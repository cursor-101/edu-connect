# Images Directory

This directory is for storing all static image assets used in the frontend application.

## File Types

-   **SVG**: Preferred for icons and logos due to scalability and small file size.
-   **PNG**: For images requiring transparency.
-   **JPG/JPEG**: For photographic images where file size is a concern.

## Usage

Import images directly into your React components. This allows the build process to optimize them and include them in the final build.

### Example

```javascript
import logo from './logo.svg';

function MyComponent() {
  return <img src={logo} alt="My App Logo" />;
}
```
