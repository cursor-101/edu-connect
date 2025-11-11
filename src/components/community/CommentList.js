import React from 'react';
import Card from '../common/Card';
import './CommentList.css';

const CommentList = ({ comments }) => {
  if (!comments || comments.length === 0) {
    return <p>No comments yet. Be the first to comment!</p>;
  }

  return (
    <div className="comment-list-container">
      <h4>Comments ({comments.length})</h4>
      <ul className="comment-list">
        {comments.map(comment => (
          <li key={comment.id} className="comment-list-item">
            <Card>
              <div className="comment-header">
                <span className="comment-author">
                  {/* The author's username is fetched from the related profiles table */}
                  {comment.profiles ? comment.profiles.username : 'Anonymous'}
                </span>
                <span className="comment-date">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="comment-content">{comment.content}</p>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommentList;
