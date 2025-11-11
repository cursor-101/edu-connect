import React, { useState } from 'react';
import Button from '../common/Button';
import './QuizView.css';

const QuizView = ({ question }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleAnswerSelect = (index) => {
    if (isSubmitted) return; // Don't allow changing answer after submission
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) {
      alert("Please select an answer.");
      return;
    }
    setIsSubmitted(true);
    setIsCorrect(selectedAnswer === question.correct_answer);
  };

  return (
    <div className="quiz-view">
      <h3>{question.title}</h3>
      <ul className="options-list">
        {question.options.map((option, index) => (
          <li
            key={index}
            className={`
              option-item 
              ${isSubmitted && index === question.correct_answer ? 'correct' : ''}
              ${isSubmitted && index === selectedAnswer && index !== question.correct_answer ? 'incorrect' : ''}
              ${selectedAnswer === index ? 'selected' : ''}
            `}
            onClick={() => handleAnswerSelect(index)}
          >
            {option}
          </li>
        ))}
      </ul>
      
      {!isSubmitted ? (
        <Button onClick={handleSubmit} disabled={selectedAnswer === null}>
          Submit Answer
        </Button>
      ) : (
        <div className={`result-message ${isCorrect ? 'correct-text' : 'incorrect-text'}`}>
          {isCorrect ? "Correct!" : "Incorrect. Try again!"}
        </div>
      )}
    </div>
  );
};

export default QuizView;
