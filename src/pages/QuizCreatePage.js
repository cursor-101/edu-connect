import React from 'react';
import { useParams } from 'react-router-dom';
import QuizForm from '../components/quiz/QuizForm';

const QuizCreatePage = () => {
  const { courseId } = useParams();

  return (
    <div className="page-container">
      <QuizForm courseId={courseId} />
    </div>
  );
};

export default QuizCreatePage;
