import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import gifs from "@/content/words/slackerGifs.json";

export function SlackerGifGallery() {
  const [viewportWidth, setViewportWidth] = useState(() => document.documentElement.clientWidth);
  const [feedback, setFeedback] = useState<{ id: string; message: string }>();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const observer = new ResizeObserver(() => setViewportWidth(document.documentElement.clientWidth));
    observer.observe(document.documentElement);
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  async function copyGif(id: string, url: string) {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setFeedback({ id, message: "Copied!" });
    } catch {
      setFeedback({ id, message: "Couldn’t copy. Try again." });
    }
    timer.current = setTimeout(() => setFeedback(undefined), 1600);
  }

  return (
    <section aria-label="Slacker GIFs" className="space-y-4">
      <p className="text-meta">Click any GIF to copy its link.</p>
      <div
        className="slacker-gif-grid grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4 items-start"
        style={{ "--slacker-viewport-width": `${viewportWidth}px` } as CSSProperties}
      >
        {gifs.map((gif) => (
          <Button
            key={gif.id}
            aria-label={`Copy GIF link: ${gif.label}`}
            onClick={() => void copyGif(gif.id, gif.gifUrl)}
            className="group relative block min-w-0 w-full rounded-none p-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-link focus-visible:outline-offset-[-2px]"
          >
            <img
              src={gif.displayUrl}
              alt={gif.label}
              width={gif.width}
              height={gif.height}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto w-full rounded-none"
              style={{ maxWidth: gif.width }}
            />
            <span className="pointer-events-none absolute right-2 top-2 bg-background/80 p-1.5 text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
              <Copy className="h-4 w-4" />
            </span>
            {feedback?.id === gif.id && (
              <span className="pointer-events-none absolute right-2 top-2 bg-background/90 px-2 py-1 text-meta" aria-hidden="true">{feedback.message}</span>
            )}
          </Button>
        ))}
      </div>
      <span role="status" className="sr-only">{feedback?.message}</span>
      <p className="text-meta">
        <a href="https://giphy.com/channel/wrnkld" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors duration-200">View on GIPHY ↗</a>
      </p>
    </section>
  );
}