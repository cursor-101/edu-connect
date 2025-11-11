import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import Button from '../common/Button';
import Input from '../common/Input';
import './QuizForm.css'; // Reusing the CSS file

const QuizForm = ({ courseId }) => {
  const [title, setTitle] = useState(''); // This is now the question text
  const [options, setOptions] = useState(['', '', '', '']); // Array of options
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(''); // Index of the correct option
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleOptionChange = (index, event) => {
    const newOptions = [...options];
    newOptions[index] = event.target.value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic validation
    if (!title.trim() || options.some(opt => !opt.trim()) || correctAnswerIndex === '') {
      setError("Please fill in all fields and select a correct answer.");
      setLoading(false);
      return;
    }

    // Ensure correct answer index is valid
    const parsedIndex = parseInt(correctAnswerIndex, 10);
    if (isNaN(parsedIndex) || parsedIndex < 0 || parsedIndex >= options.length) {
      setError("Correct answer index is invalid.");
      setLoading(false);
      return;
    }

    try {
      const { error: quizError } = await supabase
        .from('quizzes')
        .insert({
          title: title, // Question text
          options: options,
          correct_answer: parsedIndex,
          course_id: courseId,
        });

      if (quizError) throw quizError;

      navigate(`/courses/${courseId}`); // Redirect back to course detail page
    } catch (err) {
      console.error("Error creating quiz question:", err);
      setError("Failed to create quiz question. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="quiz-form">
      <h2>Add New Quiz Question</h2>
      
      <Input
        label="Question Text"
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g., What is the capital of France?"
        required
      />

      {options.map((opt, index) => (
        <Input
          key={index}
          label={`Option ${index + 1}`}
          value={opt}
          onChange={(e) => handleOptionChange(index, e)}
          placeholder={`Enter option ${index + 1}`}
          required
        />
      ))}

      <Input
        label="Correct Answer Index (0-3)"
        name="correctAnswerIndex"
        type="number"
        value={correctAnswerIndex}
        onChange={(e) => setCorrectAnswerIndex(e.target.value)}
        placeholder="e.g., 0 for the first option, 1 for the second"
        min="0"
        max={options.length - 1}
        required
      />

      {error && <p className="error-message">{error}</p>}

      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Saving Question...' : 'Save Question'}
      </Button>
    </form>
  );
};

export default QuizForm;
