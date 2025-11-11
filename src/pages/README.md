# Pages Directory

This directory contains top-level components that represent a full page or view in the application. These components are typically mapped to a specific route.

## Component Examples

-   `HomePage.js`: The landing page of the application.
-   `LoginPage.js`: A page that renders the `LoginForm` component.
-   `RegisterPage.js`: A page that renders the `RegisterForm` component.
-   `DashboardPage.js`: The user's personal dashboard after logging in.
-   `CourseListPage.js`: A page that displays a list of all available courses.
-   `CourseDetailPage.js`: A page that shows the details of a single course.
-   `CommunityPage.js`: The main page for the community forum, likely showing a list of posts.
-   `QuizCreatePage.js`: A page that hosts the form for an instructor to create a new quiz for a course.

## Implementation Guide

-   **Container Components**: Pages often act as "container" components. They are responsible for:
    1.  Fetching data required for the page using the `api` client or `useApi` hook.
    2.  Managing the state for the page.
    3.  Passing the data and state down as props to the "presentational" components from the `components/` directory.
-   **Composition**: A page component composes the final UI by assembling various layout and feature components.
-   **Routing**: Page components are the direct targets of the routes defined in the `routes/` directory.

### Example (`CourseListPage.js`)

```javascript
import React, { useState, useEffect } from 'react';
import { getCourses } from '../api/courses';
import CourseList from '../components/course/CourseList';
import Spinner from '../components/common/Spinner';

const CourseListPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courseData = await getCourses();
        setCourses(courseData);
      } catch (err) {
        setError('Failed to load courses.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>All Courses</h1>
      <CourseList courses={courses} />
    </div>
  );
};

export default CourseListPage;
```
