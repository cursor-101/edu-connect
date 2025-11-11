import React from 'react';
import { Link } from 'react-router-dom';
import CourseList from '../components/course/CourseList';
import PostList from '../components/community/PostList';
import Button from '../components/common/Button';
import './HomePage.css';

const HomePage = () => {
  // DUMMY: Mock data for featured courses
  const featuredCourses = [
    {
      id: '1',
      title: 'Introduction to React',
      description: 'Learn the fundamentals of React.js.',
      thumbnailUrl: 'https://via.placeholder.com/300x180?text=React',
      instructorName: 'Jane Doe',
    },
    {
      id: '2',
      title: 'Node.js for Beginners',
      description: 'Master backend development with Node.js.',
      thumbnailUrl: 'https://via.placeholder.com/300x180?text=Node.js',
      instructorName: 'John Smith',
    },
  ];

  // DUMMY: Mock data for recent posts
  const recentPosts = [
    {
      id: '1',
      title: 'How to manage state in React?',
      category: 'React',
      authorName: 'Alice Johnson',
      createdAt: '2 days ago',
      likes: 15,
      commentsCount: 4,
    },
    {
      id: '2',
      title: 'Best practices for REST API design',
      category: 'Node.js',
      authorName: 'Bob Williams',
      createdAt: '5 days ago',
      likes: 32,
      commentsCount: 12,
    },
  ];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to EduConnect</h1>
          <p>Your platform for learning and community interaction.</p>
          <Link to="/courses">
            <Button variant="primary">Explore Courses</Button>
          </Link>
          <Link to="/register" style={{ marginLeft: '1rem' }}>
            <Button variant="secondary">Join Us</Button>
          </Link>
        </div>
      </section>

      <section className="featured-courses-section page-container">
        <h2>Featured Courses</h2>
        {/* DUMMY: Passing mock data to CourseList */}
        <CourseList courses={featuredCourses} />
        <div className="section-footer">
          <Link to="/courses">
            <Button variant="secondary">View All Courses</Button>
          </Link>
        </div>
      </section>

      <section className="recent-posts-section page-container">
        <h2>Recent Community Posts</h2>
        {/* DUMMY: Passing mock data to PostList */}
        <PostList posts={recentPosts} />
        <div className="section-footer">
          <Link to="/community">
            <Button variant="secondary">View All Posts</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
