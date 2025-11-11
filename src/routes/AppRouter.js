import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Page Imports
import HomePage from '../pages/HomePage';
import CourseListPage from '../pages/CourseListPage';
import CourseDetailPage from '../pages/CourseDetailPage';
import CommunityPage from '../pages/CommunityPage';
import PostDetailPage from '../pages/PostDetailPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import DebugPage from '../pages/DebugPage';
import QuizPage from '../pages/QuizPage';
import AdminPage from '../pages/AdminPage';

import QuizCreatePage from '../pages/QuizCreatePage';

import PostCreatePage from '../pages/PostCreatePage';

// Route Components
import PrivateRoute from './PrivateRoute';

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/courses" element={<CourseListPage />} />
      <Route path="/courses/:id" element={<CourseDetailPage />} />
      <Route path="/community" element={<CommunityPage />} />
      <Route path="/community/:id" element={<PostDetailPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/debug" element={<DebugPage />} />
      <Route path="/courses/:courseId/quizzes/:quizId" element={<QuizPage />} />

      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />
      <Route 
        path="/admin" 
        element={
          <PrivateRoute>
            <AdminPage />
          </PrivateRoute>
        }
      />
      <Route 
        path="/courses/:courseId/quizzes/new" 
        element={
          <PrivateRoute>
            <QuizCreatePage />
          </PrivateRoute>
        }
      />
      <Route 
        path="/community/new" 
        element={
          <PrivateRoute>
            <PostCreatePage />
          </PrivateRoute>
        }
      />

      {/* Add other routes here */}
    </Routes>
  );
};

export default AppRouter;