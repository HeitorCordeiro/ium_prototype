// --- Definições de Tipos Globais ---

// Define a aparência dos dados para garantir consistência
export interface IReply {
  author: string;
  content: string;
}

export interface IPost {
  id: string; // Adicionado um ID para chaves únicas
  title: string;
  content: string;
  author: string;
  replyCount: number;
  replies: IReply[];
}

export interface ICommunity {
  id: string; // Adicionado um ID para chaves únicas
  name: string;
  members: number;
  posts: IPost[];
}

// Tipos para controle de estado da UI
export type Mode = "foco" | "entretenimento";

export type View =
  | "home"
  | "trail"
  | "communityHub"
  | "community"
  | "postDetail"
  | "group"
  | "entertainment"
  | "settings"
  | "video";

// Define todas as propriedades e funções que o Contexto irá fornecer
export interface IAppContext {
  mode: Mode;
  setMode: (mode: Mode) => void;
  view: View;
  setView: (view: View) => void;
  communities: ICommunity[];
  addPostToCommunity: (communityId: string, post: Omit<IPost, 'id' | 'replyCount' | 'replies'>) => void;
  selectedCommunity: ICommunity | null;
  selectCommunity: (community: ICommunity | null) => void;
  selectedPost: IPost | null;
  selectPost: (post: IPost | null) => void;
}
