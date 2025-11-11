import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import './PostItem.css';

const PostItem = ({ post }) => {
  return (
    <Card className="post-item-card">
      <div className="post-item-header">
        <h3 className="post-item-title">
          <Link to={`/community/${post.id}`}>{post.title}</Link>
        </h3>
        <span className="post-item-category">{post.category}</span>
      </div>
      <div className="post-item-meta">
        {/* DUMMY: Author name is hardcoded in mock data */}
        <span>by {post.authorName}</span>
        <span>&bull;</span>
        {/* DUMMY: Date is hardcoded in mock data */}
        <span>{post.createdAt}</span>
      </div>
      <div className="post-item-stats">
        <span>{post.likes} Likes</span>
        <span>&bull;</span>
        <span>{post.commentsCount} Comments</span>
      </div>
    </Card>
  );
};

export default PostItem;
