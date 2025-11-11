import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import './CommentForm.css';

const CommentForm = ({ postId, onCommentAdded }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("Comment cannot be empty.");
      return;
    }
    if (!user) {
      setError("You must be logged in to comment.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: insertError } = await supabase
        .from('comments')
        .insert({
          content: content,
          post_id: postId,
          user_id: user.id,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Pass the new comment up to the parent to display it immediately
      if (onCommentAdded) {
        onCommentAdded(data);
      }
      setContent(''); // Clear the form

    } catch (err) {
      console.error("Error posting comment:", err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h4>Add a Comment</h4>
      <textarea
        className="comment-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Join the discussion..."
        rows="4"
        disabled={!user}
      />
      {error && <p className="error-message">{error}</p>}
      <div className="comment-form-actions">
        <Button type="submit" variant="primary" disabled={loading || !user}>
          {loading ? 'Posting...' : 'Post Comment'}
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
