"use client";
// --- src/views/PostDetailView.tsx ---
import React from 'react';
import Reply from '../components/Reply';
import { useAppContext } from '../context/AppContext';

const PostDetailView = () => {
  const { selectedPost, setView } = useAppContext();

  if (!selectedPost) {
    return (
      <div>
        <h2 className="text-2xl font-bold">Nenhum post selecionado</h2>
        <button onClick={() => setView('community')} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md">
          Voltar para a Comunidade
        </button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => setView('community')} className="mb-4 px-4 py-2 bg-gray-200 rounded-md">&larr; Voltar para comunidade</button>
      <div className="p-6 bg-white border rounded-lg">
        <h2 className="text-3xl font-bold">{selectedPost.title}</h2>
        <p className="text-gray-500 mb-4">por {selectedPost.author}</p>
        <p className="my-4 text-gray-700 leading-relaxed">{selectedPost.content}</p>
        <div>
          <h3 className="text-2xl font-semibold border-b pb-2 mb-2">Respostas</h3>
          {selectedPost.replies.length > 0 ? (
            selectedPost.replies.map((reply, idx) => <Reply key={idx} reply={reply} />)
          ) : (
            <p className="text-gray-500 mt-4">Nenhuma resposta ainda. Seja o primeiro a comentar!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetailView;
