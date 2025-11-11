# Community Components Directory

This directory contains components related to the community forum feature.

## Component Examples

-   `PostList.js`: Displays a list of post items.
-   `PostItem.js`: A single item in the post list, showing the title, author, and stats (likes, comments). This is a good candidate for a `Card` component from `common`.
-   `PostForm.js`: A form for creating or editing a community post.
-   `CommentList.js`: Displays a list of comments for a post.
-   `Comment.js`: A single comment, showing the author and content.
-   `CommentForm.js`: A form for adding a new comment.

## Implementation Guide

-   **Data Flow**: Components like `PostList` will typically receive an array of post data as a prop from a parent page component (`CommunityPage.js`).
-   **Reusability**: Leverage components from `common` where possible (e.g., `Button`, `Input`, `Card`).
-   **Component Composition**: Build complex components by combining smaller ones. For example, `PostDetails` would be composed of the post content, a `CommentList`, and a `CommentForm`.

### Example (`PostItem.js`)

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';

const PostItem = ({ post }) => {
  return (
    <Card>
      <h3>
        <Link to={`/community/${post.id}`}>{post.title}</Link>
      </h3>
      <p>By {post.author.name}</p>
      <div>
        <span>{post.likes} Likes</span> | <span>{post.comments.length} Comments</span>
      </div>
    </Card>
  );
};

export default PostItem;
```
