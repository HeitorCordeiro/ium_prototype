import { YoutubePlayer } from "@/features/player/components/YoutubePlayer";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const { videoId } = await params;

  if (!videoId) {
    return (
      <div className="size-full flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-2xl font-bold mb-4">No Video ID Provided</h1>
        <p className="text-gray-500">
          Please provide a valid video ID in the URL.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="size-full mt-20 flex items-center justify-between">
        <YoutubePlayer videoId={videoId} />
      </div>
    </div>
  );
}
