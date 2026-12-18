import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Preview = { image: string; left: number; top: number; instant: boolean };
const PreviewContext = createContext<{
  move: (image: string, event: React.PointerEvent) => void;
  leave: () => void;
} | null>(null);

/* One image stays mounted between rows, so switching never crossfades. */
export function HoverPreviewProvider({ children }: { children: ReactNode }) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const pendingLeave = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const cancelLeave = () => {
    if (pendingLeave.current !== null) cancelAnimationFrame(pendingLeave.current);
    pendingLeave.current = null;
  };

  const hide = () => {
    cancelLeave();
    setPreview(null);
  };

  useEffect(() => {
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", hide, true);
    return () => {
      window.removeEventListener("resize", hide);
      window.removeEventListener("scroll", hide, true);
      cancelLeave();
    };
  }, []);

  const move = (image: string, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const width = 384;
    const height = width * 5 / 8;
    const gap = 24;
    if (window.innerWidth < width + gap * 2 || window.innerHeight < height + gap * 2) {
      hide();
      return;
    }
    cancelLeave();
    const left = e.clientX + width + gap > window.innerWidth - gap
      ? e.clientX - width - gap
      : e.clientX + gap;
    setPreview((previous) => ({
      image,
      instant: previous !== null && (previous.instant || previous.image !== image),
      left: Math.max(gap, left),
      top: Math.max(gap, Math.min(e.clientY - height / 2, window.innerHeight - height - gap)),
    }));
  };

  return (
    <PreviewContext.Provider value={{ move, leave: () => {
      cancelLeave();
      // A neighboring row's enter cancels the leave before the next paint.
      pendingLeave.current = requestAnimationFrame(hide);
    } }}>
      {children}
      {createPortal(<AnimatePresence>
        {preview && !reduce && (
          <motion.img
            src={preview.image}
            alt=""
            aria-hidden
            className="pointer-events-none fixed z-20 w-96 aspect-[8/5] object-cover object-left-top rounded-lg border border-border/40 bg-background shadow-hover-preview"
            style={{ left: preview.left, top: preview.top }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12, ease: "easeOut" } }}
            transition={{ duration: preview.instant ? 0 : 0.12, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>, document.body)}
    </PreviewContext.Provider>
  );
}

/* Touch, reduced motion, and viewports without enough room show only content. */
export function HoverPreview({ image, children, className = "" }: {
  image?: string;
  children: ReactNode;
  className?: string;
}) {
  const shared = useContext(PreviewContext);
  const preloadedImage = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!image) return;
    const preload = new Image();
    preloadedImage.current = preload;
    preload.src = image;
    void preload.decode().catch(() => undefined);
  }, [image]);

  return (
    <div
      className={`relative ${className}`}
      onPointerEnter={image ? (event) => shared?.move(image, event) : undefined}
      onPointerMove={image ? (event) => shared?.move(image, event) : undefined}
      onPointerLeave={shared?.leave}
    >
      {children}
    </div>
  );
}
