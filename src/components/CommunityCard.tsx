// --- src/components/CommunityCard.tsx ---
import React from 'react';
import { ICommunity } from '../types';

interface Props {
  community: ICommunity;
  onClick: () => void;
}

const CommunityCard = ({ community, onClick }: Props) => (
  <div 
    className="p-5 mb-4 bg-white border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-500 cursor-pointer transition-all duration-200" 
    onClick={onClick}
  >
    <h3 className="text-xl font-bold text-gray-800">{community.name}</h3>
    <span className="text-gray-500">{community.members.toLocaleString('pt-BR')} membros</span>
  </div>
);

export default CommunityCard;