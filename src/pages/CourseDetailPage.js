import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import Spinner from '../components/common/Spinner';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useAuth } from '../contexts/AuthContext'; // Import useAuth
import QuizList from '../components/quiz/QuizList';
import './CourseDetailPage.css';

const CourseDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth(); // Get the logged-in user
  const [course, setCourse] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourseData = async () => {
      setLoading(true);
      setError(null);
      try {
        const coursePromise = supabase
          .from('courses')
          .select('*, profiles ( username )')
          .eq('id', id)
          .single();

        const quizzesPromise = supabase
          .from('quizzes')
          .select('*')
          .eq('course_id', id);

        const [{ data: courseData, error: courseError }, { data: quizzesData, error: quizzesError }] = await Promise.all([coursePromise, quizzesPromise]);

        if (courseError) throw courseError;
        if (quizzesError) throw quizzesError;
        
        setCourse(courseData);
        setQuizzes(quizzesData);

      } catch (err) {
        console.error("Error fetching course data:", err);
        setError('Failed to load course data. Check the console for details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <p className="error-message">{error}</p>;
  if (!course) return <p>Course not found.</p>;

  // Check if the logged-in user is the instructor for this course
  const isInstructor = user && user.id === course.teacher_id;

  const thumbnailUrl = `https://via.placeholder.com/600x400?text=${encodeURIComponent(course.title)}`;

  return (
    <div className="page-container course-detail-page">
      <Card>
        <img src={thumbnailUrl} alt={course.title} className="course-detail-img" />
        <h1>{course.title}</h1>
        <p className="course-detail-instructor">Instructor: {course.profiles ? course.profiles.username : 'N/A'}</p>
        <p>{course.description}</p>
        
        <Button variant="primary" style={{ marginBottom: '2rem' }}>Enroll Now</Button>

        {/* Instructor-only controls */}
        {isInstructor && (
          <div className="instructor-controls">
            <Link to={`/courses/${course.id}/quizzes/new`}>
              <Button variant="secondary">Create New Quiz</Button>
            </Link>
          </div>
        )}

        <QuizList quizzes={quizzes} courseId={course.id} />
      </Card>
    </div>
  );
};

export default CourseDetailPage;
