// --- src/components/Reply.tsx ---
import React from 'react';
import { IReply } from '../types';

const Reply = ({ reply }: { reply: IReply }) => (
  <div className="border-t border-gray-200 mt-3 pt-3">
    <p className="text-gray-800">
      <strong className="font-semibold text-blue-600">{reply.author}</strong>: {reply.content}
    </p>
  </div>
);

export default Reply;