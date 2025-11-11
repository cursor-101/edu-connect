import React, { useState, useEffect } from 'react';
import CourseList from '../components/course/CourseList';
import Spinner from '../components/common/Spinner';
import { supabase } from '../supabaseClient'; // Import supabase client

const CourseListPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch courses from Supabase
        const { data, error } = await supabase
          .from('courses')
          .select('*');

        if (error) {
          throw error;
        }

        // DUMMY: The CourseCard component expects instructorName and thumbnailUrl.
        // We will add this data to our database and queries later.
        const coursesWithDummyExtras = data.map(course => ({
          ...course,
          instructorName: 'TBD', // Placeholder
          thumbnailUrl: `https://via.placeholder.com/300x180?text=${encodeURIComponent(course.title)}`
        }));

        setCourses(coursesWithDummyExtras);

      } catch (err) {
        console.error("Error fetching courses:", err);
        setError('Failed to load courses. Check the console for details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="page-container">
      <h1>All Courses</h1>
      <CourseList courses={courses} />
    </div>
  );
};

export default CourseListPage;
