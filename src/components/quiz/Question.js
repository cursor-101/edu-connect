import React from 'react';
import './Question.css';

const Question = ({ question, onAnswerSelect, selectedAnswer }) => {
  return (
    <div className="question-container">
      <h3>{question.text}</h3>
      <ul className="question-options">
        {question.options.map((option, index) => (
          <li key={index} className={`option-item ${selectedAnswer === option ? 'selected' : ''}`}>
            <label>
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => onAnswerSelect(option)}
              />
              {option}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;
