/**
 * Extracts the YouTube video ID from different URL formats
 *
 * Supported formats:
 * - https://youtu.be/VIDEO_ID
 * - https://youtu.be/VIDEO_ID?si=PARAMETER
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://www.youtube.com/watch?v=VIDEO_ID&PARAMETERS
 *
 * @param url YouTube video URL
 * @returns Video ID or null if the URL is invalid
 */
export const extractVideoId = (url: string): string | null => {
  if (!url) return null;

  // Handle youtu.be format
  if (url.includes("youtu.be")) {
    const match = url.match(/youtu\.be\/([^?&]+)/);
    return match ? match[1] : null;
  }

  // Handle youtube.com format
  if (url.includes("youtube.com/watch")) {
    const urlObj = new URL(url);
    return urlObj.searchParams.get("v");
  }

  // Check if the string provided is already an ID (11 characters)
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return url;
  }

  return null;
};
