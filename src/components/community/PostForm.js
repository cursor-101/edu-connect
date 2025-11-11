import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';
import './PostForm.css';

const PostForm = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError("You must be logged in to create a post.");
      return;
    }
    if (!title.trim() || !content.trim() || !category.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: insertError } = await supabase
        .from('posts')
        .insert({
          title,
          content,
          category,
          user_id: user.id,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      navigate(`/community/${data.id}`); // Navigate to the new post's detail page
    } catch (err) {
      console.error("Error creating post:", err);
      setError("Failed to create post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="post-form-card">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="Title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
          required
        />
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            className="form-control"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post content here..."
            rows="10"
            required
          />
        </div>
        <Input
          label="Category"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g., General, Questions, Announcements"
          required
        />

        {error && <p className="error-message">{error}</p>}

        <Button type="submit" variant="primary" disabled={loading || !user}>
          {loading ? 'Creating...' : 'Create Post'}
        </Button>
      </form>
    </Card>
  );
};

export default PostForm;
