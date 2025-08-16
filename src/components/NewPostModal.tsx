// --- src/components/NewPostModal.tsx ---
import React, { useState } from 'react';
import { IPost } from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
  onPostCreate: (post: Omit<IPost, 'id' | 'replyCount' | 'replies'>) => void;
}

const NewPostModal = ({ open, onClose, onPostCreate }: Props) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  if (!open) return null;

  const handlePublish = () => {
    if (!title.trim() || !content.trim()) {
      alert("Título e conteúdo não podem estar vazios!");
      return;
    }
    onPostCreate({ title, content, author: "Você" });
    setTitle("");
    setContent("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Criar Novo Post</h2>
        <input
          type="text"
          placeholder="Título do post"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full p-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Escreva seu conteúdo aqui..."
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full p-2 border rounded-md mb-4 h-40 resize-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
          <button onClick={handlePublish} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Publicar</button>
        </div>
      </div>
    </div>
  );
};

export default NewPostModal;