"use client";

import AddToLibraryInput from "@/features/library/components/add-to-library-input";
import SavedVideos from "@/features/library/components/saved-videos";

export default function Home() {
  return (
    <div className="size-full flex flex-col items-center justify-center min-h-screen p-4 -mt-20">
      <AddToLibraryInput />
      <SavedVideos />
    </div>
  );
}
