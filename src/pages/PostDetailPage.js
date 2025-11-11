import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import Spinner from '../components/common/Spinner';
import Card from '../components/common/Card';
import CommentList from '../components/community/CommentList';
import CommentForm from '../components/community/CommentForm';
import './PostDetailPage.css';

const PostDetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPostAndComments = useCallback(async () => {
    // setLoading(true); // Keep loading state for initial fetch only
    setError(null);
    try {
      // Fetch post details including author's username
      const postPromise = supabase
        .from('posts')
        .select(`*, profiles ( username )`)
        .eq('id', id)
        .single();

      // Fetch comments for the post including author's username
      const commentsPromise = supabase
        .from('comments')
        .select(`*, profiles ( username )`)
        .eq('post_id', id)
        .order('created_at', { ascending: true });

      const [{ data: postData, error: postError }, { data: commentsData, error: commentsError }] = await Promise.all([postPromise, commentsPromise]);

      if (postError) throw postError;
      if (commentsError) throw commentsError;

      setPost(postData);
      setComments(commentsData);

    } catch (err) {
      console.error("Error fetching post details:", err);
      setError('Failed to load post details. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPostAndComments();
  }, [fetchPostAndComments]);

  const handleCommentAdded = (newComment) => {
    // To display the new comment immediately, we need the author's username.
    // We can either refetch all comments or optimistically update the UI.
    // For simplicity, we'll refetch.
    fetchPostAndComments();
  };

  if (loading) return <Spinner />;
  if (error) return <p className="error-message">{error}</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="page-container post-detail-page">
      <Card>
        <div className="post-detail-header">
          <h1>{post.title}</h1>
          <span className="post-detail-category">{post.category}</span>
        </div>
        <p className="post-detail-meta">
          by {post.profiles ? post.profiles.username : 'Anonymous'} &bull; {new Date(post.created_at).toLocaleDateString()} &bull; {post.views} Views &bull; {post.likes} Likes
        </p>
        <div className="post-detail-content">
          <p>{post.content}</p>
        </div>
        
        <hr />

        <CommentList comments={comments} />
        <CommentForm postId={post.id} onCommentAdded={handleCommentAdded} />
      </Card>
    </div>
  );
};

export default PostDetailPage;