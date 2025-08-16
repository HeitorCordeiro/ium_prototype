"use client";
import React, { useState } from 'react';
import Post from '../components/Post';
import NewPostModal from '../components/NewPostModal';
import { useAppContext } from '../context/AppContext';

const CommunityView = () => {
  const { selectedCommunity, selectPost, setView, addPostToCommunity } = useAppContext();
  const [showModal, setShowModal] = useState(false);

  if (!selectedCommunity) {
    return (
      <div>
        <h2 className="text-2xl font-bold">Nenhuma comunidade selecionada</h2>
        <button onClick={() => setView('communityHub')} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md">
          Voltar para o Hub
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold">{selectedCommunity.name}</h2>
          <p className="text-gray-500">{selectedCommunity.members.toLocaleString('pt-BR')} membros</p>
        </div>
        <div>
          <button onClick={() => setView('communityHub')} className="mr-2 px-4 py-2 bg-gray-200 rounded-md">&larr; Ver todas</button>
          <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-500 text-white rounded-md">Criar Post</button>
        </div>
      </div>
      <NewPostModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onPostCreate={(post) => addPostToCommunity(selectedCommunity.id, post)}
      />
      <div>
        {selectedCommunity.posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            onClick={() => selectPost(post)}
          />
        ))}
      </div>
    </div>
  );
};

export default CommunityView;
