import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { VideoMetadata } from "../types/types";

export interface StoredVideo extends VideoMetadata {
  addedAt: number;
}

interface VideoLibraryState {
  videos: StoredVideo[];
  addVideo: (metadata: VideoMetadata) => StoredVideo | null;
  removeVideo: (videoId: string) => boolean;
  getVideoById: (videoId: string) => StoredVideo | null;
}

export const useVideoLibrary = create<VideoLibraryState>()(
  persist(
    (set, get) => ({
      videos: [],

      addVideo: ({ id, ...metadata }: VideoMetadata) => {
        // Check if video already exists
        const existingVideo = get().videos.find((video) => video.id === id);
        if (existingVideo) {
          console.warn(`Video with ID ${id} already exists in storage`);
          return existingVideo;
        }

        const newVideo: StoredVideo = {
          id,
          addedAt: Date.now(),
          ...metadata,
        };

        set((state) => ({
          videos: [newVideo, ...state.videos],
        }));

        return newVideo;
      },

      removeVideo: (videoId: string) => {
        const prevLength = get().videos.length;

        set((state) => ({
          videos: state.videos.filter((video) => video.id !== videoId),
        }));

        return get().videos.length < prevLength;
      },

      getVideoById: (videoId: string) => {
        return get().videos.find((video) => video.id === videoId) || null;
      },
    }),
    {
      name: "youtube-video-library",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
