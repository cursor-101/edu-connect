# Quiz Components Directory

This directory contains components for creating, taking, and viewing quizzes.

## Component Examples

-   `QuizView.js`: The main component for displaying a single quiz question (which is a 'quiz' entry in the database) and handling user interaction.
-   `QuizForm.js`: A form for instructors to create or edit a single quiz question, including its text, options, and the index of the correct answer.
-   `Question.js`: A component to display a single quiz question and its answer choices, typically used within `QuizView.js`.
-   `QuizResult.js`: A component to display the results of a completed quiz, showing the score and correct/incorrect answers.

## Implementation Guide

-   **State Management**: The `QuizView` component will need to manage significant state, including the current question index, the user's selected answers for each question, and a timer if applicable.
-   **API Interaction**: Components will interact with the `/api/quizzes` endpoints to fetch quiz data and submit answers.
-   **Conditional Rendering**: The components will need to render different views based on the state of the quiz (e.g., showing the questions, a loading spinner, or the final results).

### Example (`Question.js`)

```javascript
import React from 'react';

const Question = ({ question, onAnswerSelect, selectedAnswer }) => {
  return (
    <div>
      <h3>{question.text}</h3>
      <ul>
        {question.options.map((option, index) => (
          <li key={index}>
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
```
