"use client";

import { useVideoLibrary } from "@/features/library/store/video-library-store";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useVideoPlayer } from "../hooks/useVideoPlayer";
import { YouTubeEmbed } from "./YoutubeEmbed";

interface YoutubePlayerProps {
  videoId: string;
}

export function YoutubePlayer({ videoId }: YoutubePlayerProps) {
  const {
    handleReady,
    isExpanded,
    isReady,
    opts,
    playerRef,
    setIsExpanded,
    setIsReady,
  } = useVideoPlayer({});
  const video = useVideoLibrary((state) => state.getVideoById(videoId));

  return (
    <motion.div
      className={cn(
        "rounded-2xl size-9/12 aspect-video bg-black/80 z-30 overflow-hidden",
        {
          "animate-pulse bg-zinc-900/80": !isReady,
        }
      )}
      style={{
        height: "100%",
        maxWidth: "100%",
      }}
      layout
      transition={{
        duration: 0.2,
        ease: "linear",
      }}
    >
      <YouTubeEmbed
        isReady={isReady}
        videoId={videoId}
        title={video?.title ?? ""}
        opts={opts}
        onReady={handleReady}
        onPlay={() => setIsExpanded(true)}
        onPause={() => setIsExpanded(false)}
        onEnd={() => setIsExpanded(false)}
      />
    </motion.div>
  );
}
