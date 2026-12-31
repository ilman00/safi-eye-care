export type PatientVideo = {
  /** Shown under the video, e.g. "SMILE laser: my experience". */
  title: string;
  /** Any YouTube link: watch, youtu.be, Shorts or embed. */
  youtubeUrl?: string;
  /** true shows a drawing with a "Sample video" label. Remove it when you add a real YouTube link. */
  sample?: boolean;
  /** Optional small label, e.g. "Cataract surgery". */
  treatment?: string;
};

/* SAMPLES ONLY, to show the design. Replace all of these before the website goes live.
   If the list is empty, the whole section is hidden.
   Only add videos of the clinic's own patients who gave written permission.
   Example:
   { title: "My cataract surgery", youtubeUrl: "https://youtu.be/VIDEO_ID", treatment: "Cataract surgery" }, */
export const patientVideos: PatientVideo[] = [
  { title: "Video title goes here", treatment: "Treatment name", sample: true },
  { title: "Video title goes here", treatment: "Treatment name", sample: true },
  { title: "Video title goes here", treatment: "Treatment name", sample: true },
  { title: "Video title goes here", treatment: "Treatment name", sample: true },
];

/** Gets the 11-character video ID from a YouTube link, or null if the link is not a YouTube video. */
export function getYouTubeId(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  let id: string | null | undefined;
  if (host === "youtu.be") {
    id = parts[0];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = ["shorts", "embed", "live"].includes(parts[0]) ? parts[1] : url.searchParams.get("v");
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** The cards to show. A sample has no video ID. Real entries with a missing or wrong link are left out. */
export function getVisibleVideos() {
  return patientVideos.flatMap<PatientVideo & { id: string | null }>((video) => {
    if (video.sample) return [{ ...video, id: null }];
    const id = getYouTubeId(video.youtubeUrl ?? "");
    return id ? [{ ...video, id }] : [];
  });
}
