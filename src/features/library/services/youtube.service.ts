import axios from "axios";
import { VideoMetadata } from "../types/types";

export const getVideoMetadata = async (
  videoId: string
): Promise<VideoMetadata | null> => {
  const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  if (!API_KEY || !BASE_URL) {
    throw new Error(
      "API_KEY or BASE_URL is not defined in the environment variables."
    );
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        part: "snippet,statistics,contentDetails,player,status",
        id: videoId,
        key: API_KEY,
      },
    });

    const videoData = response.data.items[0];

    if (!videoData) {
      return null;
    }

    const metadata: VideoMetadata = {
      title: videoData.snippet.title,
      thumbnail: videoData.snippet.thumbnails.high.url,
      views: videoData.statistics.viewCount,
      author: videoData.snippet.channelTitle,
      id: videoData.id,
      publishedAt: videoData.snippet.publishedAt,
      description: videoData.snippet.description,
      likeCount: videoData.statistics.likeCount,
      channelId: videoData.snippet.channelId,
      channelName: videoData.snippet.channelTitle,
      tags: videoData.snippet.tags || [],
      defaultLanguage: videoData.snippet.defaultLanguage,
      player: videoData.player.embedHtml,
    };

    return metadata;
  } catch (error) {
    console.error("Error fetching video metadata:", error);
    return null;
  }
};
