import { Clock, EllipsisVertical, Eye } from "lucide-react";
import Link from "next/link";
import { VideoMetadata } from "../../types/types";

export default function VideoPreviewDetails({
  title,
  publishedAt,
  id,
  channelId,
  channelName,
  views,
}: VideoMetadata) {
  return (
    <div className="w-full p-2 justify-start">
      <div className="flex flex-row items-start justify-between">
        <Link href={`/app/watch/${id}`}>
          <h3
            className="text-white font-medium text-lg line-clamp-2 mb-2"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {title}
          </h3>
        </Link>

        <button className="text-gray-400 cursor-pointer hover:text-white transition-colors pt-1">
          <EllipsisVertical className="h-6 w-6" />
        </button>
      </div>

      <div className="flex flex-row items-center space-x-2">
        <Link href={`/channel/${channelId}`} className="truncate max-w-[40%]">
          <span className="text-white truncate">{channelName}</span>
        </Link>

        <div className="flex flex-row space-x-1 items-center">
          <Clock className="w-4 h-4 text-gray-400" />
          {/* <span className="truncate">
            {formatRelativeDate(publication_at)}
          </span> */}
        </div>
        <div className="flex flex-row space-x-1 items-center">
          <Eye className="w-4 h-4 text-gray-400" />
          {/* <span>{formatViews(views)}</span> */}
        </div>
      </div>
    </div>
  );
}
