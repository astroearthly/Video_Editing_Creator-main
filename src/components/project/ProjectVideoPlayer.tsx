import { useState } from "react";
import { parseVideoUrl } from "@/lib/video";
import { PlayIcon } from "@/components/shared/PlayIcon";

interface ProjectVideoPlayerProps {
  videoUrl: string;
  poster: string;
  title: string;
}

/**
 * Shows the poster until the visitor presses play, then loads the video
 * (direct file, YouTube or Vimeo). Nothing heavy loads before that click.
 */
export function ProjectVideoPlayer({ videoUrl, poster, title }: ProjectVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const source = parseVideoUrl(videoUrl);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-none bg-surface">
      {!playing ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <img
            src={poster}
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-overlay opacity-20 transition-opacity duration-500 group-hover:opacity-0" />
          <span className="absolute inset-0 grid place-items-center">
            <PlayIcon variant="solid" className="group-hover:scale-105" />
          </span>
        </button>
      ) : source.kind === "file" ? (
        <video
          src={source.src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full bg-background object-contain"
        />
      ) : (
        <iframe
          src={source.embedUrl}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}
