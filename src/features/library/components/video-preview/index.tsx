import { Clock } from "lucide-react";
import Link from "next/link";
import { VideoMetadata } from "../../types/types";
import AuthorImage from "../author-avatar";
import VideoPreviewDetails from "./video-preview-details";

export function VideoPreview(metadata: VideoMetadata) {
  const { title, publishedAt, id, channelId, channelName, thumbnail, views } =
    metadata;

  return (
    <div className="group shadow-input row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-neutral-200 p-4 transition duration-200 hover:shadow-xl border-white/[0.2] bg-black shadow-none">
      <div className="relative aspect-video rounded-t-lg mb-4">
        <Link href={`/app/watch/${id}`}>
          <img src={thumbnail} alt={"Imagem do video"} />

          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {/* {formatVideoDuration(duration)} */}
          </div>
        </Link>

        <AuthorImage
          className="bg-do absolute bottom-[-0.5rem] left-[-0.25rem] border-8 border-black"
          size={40}
          channelTitle={channelName}
          channelId={channelId}
          src={""}
        />
      </div>

      <div className="group-hover:translate-x-2 px-2 transition-transform duration-200">
        <VideoPreviewDetails {...metadata} key={id} />
      </div>
    </div>
  );
}
