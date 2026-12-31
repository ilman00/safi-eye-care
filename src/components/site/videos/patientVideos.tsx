import VideoCard from "./videoCard";
import { getVisibleVideos } from "./videosData";

/* Placeholder content: replace when the client sends theirs. */
const content = {
  heading: "See Real Patient Experiences Before You Decide",
  text: "Watch patients talk about their treatment at Safi Eye Care, and learn what to expect before, during and after a procedure.",
};

export default function PatientVideos() {
  const videos = getVisibleVideos();
  if (videos.length === 0) return null;

  return (
    <section id="patient-videos" aria-labelledby="patient-videos-title" className="scroll-mt-28 bg-white px-4 py-10 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center md:mb-12">
          <h2 id="patient-videos-title" className="text-balance text-3xl font-bold text-accent md:text-5xl md:leading-tight">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-lg">{content.text}</p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-8 md:gap-x-6">
          {videos.map((video, i) => (
            <li key={i} className="w-[calc(50%-0.5rem)] md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
              <VideoCard id={video.id} title={video.title} treatment={video.treatment} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
