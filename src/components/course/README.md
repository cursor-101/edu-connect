# Course Components Directory

This directory contains components related to the course features of the application.

## Component Examples

-   `CourseList.js`: Renders a list of `CourseCard` components.
-   `CourseCard.js`: A component that displays a summary of a single course (title, instructor, thumbnail) and links to the course detail page.
-   `CourseDetails.js`: A component that shows the full details of a course, including its description, curriculum, and list of quizzes/assignments.
-   `CourseForm.js`: A form for instructors to create or edit a course.
-   `EnrollButton.js`: A button that allows a student to enroll in a course.

## Implementation Guide

-   **Data-Driven**: These components will be heavily driven by data fetched from the backend. They should receive this data as props from their parent page components.
-   **Role-Based Rendering**: Some components may need to render differently based on the user's role (e.g., an instructor sees an "Edit" button, while a student sees an "Enroll" button). This logic can be controlled by props passed down from the parent.
-   **Composition**: Use `common` components like `Card`, `Button`, and `ProgressBar` to build the UI.

### Example (`CourseCard.js`)

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';

const CourseCard = ({ course }) => {
  return (
    <Card>
      <img src={course.thumbnailUrl} alt={course.title} />
      <h4>{course.title}</h4>
      <p>Instructor: {course.instructor.name}</p>
      <Link to={`/courses/${course.id}`}>
        <button>View Course</button>
      </Link>
    </Card>
  );
};

export default CourseCard;
```
