import { site } from "@/generated/public";
import type { Video } from "@/lib/content/types";
import { Artwork } from "./library";
import { VideoControls } from "./video-controls";

export function VideoPlayer({ video }: { video: Video }) {
  const { title, occasion, durationSeconds, poster, description, youtubeId } = video;
  const label = site.occasions.find(item => item.slug === occasion)?.name;
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = String(durationSeconds % 60).padStart(2, "0");
  return <div className="video-player">
    <VideoControls key={youtubeId} youtubeId={youtubeId} title={title}>
      <Artwork kind={occasion} media={poster} />
    </VideoControls>
    <div className="video-caption">
      <div className="kicker">{label} · <time dateTime={`PT${durationSeconds}S`}>{minutes}:{seconds}</time></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  </div>;
}
