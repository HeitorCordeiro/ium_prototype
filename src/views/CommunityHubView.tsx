"use client";
import React, { useState } from 'react';
import CommunityCard from '../components/CommunityCard';
import { useAppContext } from '../context/AppContext';

const CommunityHubView = () => {
  const { communities, selectCommunity } = useAppContext();
  const [search, setSearch] = useState("");

  const filtered = communities.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-4xl font-bold mb-2 text-gray-800">Comunidades</h2>
      <p className="text-gray-500 mb-6">Explore espaços para colaborar e aprender.</p>
      <input
        type="search"
        placeholder="Encontrar uma comunidade..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6 focus:ring-2 focus:ring-blue-500"
      />
      <div>
        {filtered.map(c => (
          <CommunityCard
            key={c.id}
            community={c}
            onClick={() => selectCommunity(c)}
          />
        ))}
      </div>
    </div>
  );
};

export default CommunityHubView;