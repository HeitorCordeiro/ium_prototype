// --- src/components/Post.tsx ---
import React from 'react';
import { IPost } from '../types';

interface Props {
  post: IPost;
  onClick: () => void;
}

const Post = ({ post, onClick }: Props) => (
  <div className="p-4 mb-4 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200" onClick={onClick}>
    <h4 className="text-lg font-semibold text-gray-900">{post.title}</h4>
    <div className="text-sm text-gray-500 flex justify-between items-center mt-2">
      <span>por {post.author}</span>
      <span className="bg-gray-200 px-2 py-1 rounded-full text-xs font-medium">{post.replyCount} respostas</span>
    </div>
  </div>
);

export default Post;
