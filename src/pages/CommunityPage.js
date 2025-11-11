import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostList from '../components/community/PostList';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';
import { supabase } from '../supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import './CommunityPage.css';

const CommunityPage = () => {
  const { user } = useAuth(); // Get the logged-in user
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch posts from Supabase, including author's username and comments count
        const { data, error } = await supabase
          .from('posts')
          .select(`
            *,
            profiles ( username ),
            comments ( count )
          `)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        const postsWithDetails = data.map(post => ({
          ...post,
          authorName: post.profiles ? post.profiles.username : 'Anonymous',
          commentsCount: post.comments ? post.comments.length : 0, // Count comments
          createdAt: new Date(post.created_at).toLocaleDateString()
        }));

        setPosts(postsWithDetails);

      } catch (err) {
        console.error("Error fetching posts:", err);
        setError('Failed to load posts. Check the console for details.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="page-container">
      <div className="community-header">
        <h1>Community Forum</h1>
        {user && ( // Only show button if user is logged in
          <Link to="/community/new">
            <Button variant="primary">Create New Post</Button>
          </Link>
        )}
      </div>
      <PostList posts={posts} />
    </div>
  );
};

export default CommunityPage;
