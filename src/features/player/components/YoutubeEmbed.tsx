"use client";

import { cn } from "@/lib/utils";
import YouTube from "react-youtube";
import { Options, YouTubePlayer } from "youtube-player/dist/types";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  opts: Options;
  isReady: boolean;
  onReady: (event: { target: YouTubePlayer }) => void;
  onPlay: () => void;
  onPause: () => void;
  onEnd: () => void;
}

export function YouTubeEmbed({
  videoId,
  title,
  opts,
  isReady,
  onReady,
  onPlay,
  onPause,
  onEnd,
}: YouTubeEmbedProps) {
  return (
    <YouTube
      videoId={videoId}
      title={title}
      opts={opts}
      className="size-full"
      iframeClassName={cn(
        "size-full rounded-xl transition-opacity duration-500",
        {
          "opacity-0": !isReady,
          "opacity-100": isReady,
        }
      )}
      onReady={onReady}
      onPlay={onPlay}
      onPause={onPause}
      onEnd={onEnd}
      loading="eager"
    />
  );
}
