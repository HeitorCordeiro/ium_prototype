// filepath: /features_demo/features_demo/src/services/youtube/types.ts

export interface VideoMetadata {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  views: number;
  likeCount?: number;
  author: string;
  publishedAt: string;
  channelId: string;
  channelName: string;
  tags: string[];
  defaultLanguage?: string;
  player?: string;
}
