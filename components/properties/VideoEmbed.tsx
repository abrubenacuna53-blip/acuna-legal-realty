import { PlayCircle } from "lucide-react";

interface VideoEmbedProps {
  youtubeUrl?: string | null;
  tiktokUrl?: string | null;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    let videoId: string | null = null;

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1);
    } else if (parsed.hostname.includes("youtube.com")) {
      videoId = parsed.searchParams.get("v");
      if (!videoId && parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.replace("/embed/", "");
      }
      if (!videoId && parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.replace("/shorts/", "");
      }
    }

    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}

export function VideoEmbed({ youtubeUrl, tiktokUrl }: VideoEmbedProps) {
  const youtubeEmbed = youtubeUrl ? getYouTubeEmbedUrl(youtubeUrl) : null;

  if (!youtubeUrl && !tiktokUrl) return null;

  return (
    <div className="space-y-6">
      {youtubeEmbed && (
        <div className="aspect-video w-full overflow-hidden rounded-sm border border-gold/25">
          <iframe
            src={youtubeEmbed}
            title="Video de YouTube de la propiedad"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}

      {tiktokUrl && (
        <a
          href={tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline w-fit"
        >
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          Ver video en TikTok
        </a>
      )}
    </div>
  );
}
