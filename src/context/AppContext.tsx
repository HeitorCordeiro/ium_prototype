"use client";
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { IAppContext, Mode, View, ICommunity, IPost } from '../types';
import { initialCommunities } from '../data/mockData';

// Cria o Contexto com um valor padrão (pode ser null ou um objeto mock)
const AppContext = createContext<IAppContext | null>(null);

// Cria um Provedor de Contexto. É um componente que vai "envolver" a aplicação
export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<Mode>("foco");
  const [view, setView] = useState<View>("home");
  const [communities, setCommunities] = useState<ICommunity[]>(initialCommunities);
  const [selectedCommunity, setSelectedCommunity] = useState<ICommunity | null>(null);
  const [selectedPost, setSelectedPost] = useState<IPost | null>(null);

  // Funções para manipular o estado. Elas serão passadas pelo contexto.
  const selectCommunity = (community: ICommunity | null) => {
    setSelectedCommunity(community);
    if (community) {
      setView("community");
    }
  };

  const selectPost = (post: IPost | null) => {
    setSelectedPost(post);
    if (post) {
      setView("postDetail");
    }
  };
  
  const addPostToCommunity = (communityId: string, postData: Omit<IPost, 'id' | 'replyCount' | 'replies'>) => {
    const newPost: IPost = {
      ...postData,
      id: `post-${Date.now()}`,
      replyCount: 0,
      replies: [],
    };

    const updatedCommunities = communities.map(c => {
      if (c.id === communityId) {
        const updatedPosts = [newPost, ...c.posts];
        return { ...c, posts: updatedPosts };
      }
      return c;
    });

    setCommunities(updatedCommunities);
    // Atualiza a comunidade selecionada para refletir a mudança
    if (selectedCommunity?.id === communityId) {
        const updatedCommunity = updatedCommunities.find(c => c.id === communityId);
        if(updatedCommunity) setSelectedCommunity(updatedCommunity);
    }
  };

  // O valor que será compartilhado com todos os componentes filhos
  const value: IAppContext = {
    mode,
    setMode,
    view,
    setView,
    communities,
    addPostToCommunity,
    selectedCommunity,
    selectCommunity,
    selectedPost,
    selectPost,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook customizado para facilitar o uso do contexto nos componentes
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de um AppContextProvider');
  }
  return context;
};
