import { cn } from "@/lib/utils";
import { useVideoLibrary } from "../store/video-library-store";
import { VideoPreview } from "./video-preview";

export default function SavedVideos() {
  const videos = useVideoLibrary((state) => state.videos);

  return (
    <div
      className={cn(
        "size-full flex items-center justify-between flex-wrap gap-4",
        {
          hidden: videos.length === 0,
        }
      )}
    >
      <h2 className="text-3xl font-bold text-white mb-4 w-full text-start">
        Biblioteca
      </h2>

      {videos.map((video) => (
        <div key={video.id} className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4">
          <VideoPreview {...video} />
        </div>
      ))}
    </div>
  );
}
