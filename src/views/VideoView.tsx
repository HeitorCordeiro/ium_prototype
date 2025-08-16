"use client";
import React from "react";

const VideoView = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Vídeo Educacional</h2>
      <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Video Educacional"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default VideoView;
