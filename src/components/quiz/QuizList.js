import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import './QuizList.css';

const QuizList = ({ quizzes, courseId }) => {
  if (!quizzes || quizzes.length === 0) {
    return <p>No quizzes available for this course yet.</p>;
  }

  return (
    <div className="quiz-list-container">
      <h3>Quizzes</h3>
      <ul className="quiz-list">
        {quizzes.map(quiz => (
          <li key={quiz.id} className="quiz-list-item">
            <Card>
              <div className="quiz-info">
                <span className="quiz-title">{quiz.title}</span>
                <Link to={`/courses/${courseId}/quizzes/${quiz.id}`}>
                  <button className="btn btn-primary">Start Quiz</button>
                </Link>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuizList;
