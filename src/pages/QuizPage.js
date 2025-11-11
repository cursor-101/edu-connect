import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import Spinner from '../components/common/Spinner';
import QuizView from '../components/quiz/QuizView';

const QuizPage = () => {
  const { quizId } = useParams();
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuizQuestion = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error } = await supabase
          .from('quizzes')
          .select('*')
          .eq('id', quizId)
          .single();

        if (error) throw error;

        setQuizQuestion(data);

      } catch (err) {
        console.error("Error fetching quiz question:", err);
        setError('Failed to load the quiz question. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizQuestion();
  }, [quizId]);

  if (loading) return <Spinner />;
  if (error) return <p className="error-message">{error}</p>;
  if (!quizQuestion) return <p>Quiz question not found.</p>;

  return (
    <div className="page-container">
      <QuizView question={quizQuestion} />
    </div>
  );
};

export default QuizPage;