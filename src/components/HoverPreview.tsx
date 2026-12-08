import { ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/* Floating preview beside the cursor. Touch, reduced motion, and viewports
   without enough room show only the content. */
export function HoverPreview({
  image,
  children,
  className = "",
  angle = 0,
}: {
  image?: string;
  children: ReactNode;
  className?: string;
  angle?: number;
}) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const [position, setPosition] = useState({ left: 0, top: 0 });
  const preloadedImage = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!image) return;
    const preload = new Image();
    preloadedImage.current = preload;
    preload.src = image;
    void preload.decode().catch(() => undefined);
  }, [image]);

  useEffect(() => {
    const hide = () => setShow(false);
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", hide, true);
    return () => {
      window.removeEventListener("resize", hide);
      window.removeEventListener("scroll", hide, true);
    };
  }, []);

  if (!image) return <div className={className}>{children}</div>;

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const width = 384;
    const height = width * 5 / 8;
    const gap = 24;
    if (window.innerWidth < width + gap * 2 || window.innerHeight < height + gap * 2) {
      setShow(false);
      return;
    }
    const left = e.clientX + width + gap > window.innerWidth - gap
      ? e.clientX - width - gap
      : e.clientX + gap;
    setPosition({
      left: Math.max(gap, left),
      top: Math.max(gap, Math.min(e.clientY - height / 2, window.innerHeight - height - gap)),
    });
    setShow(true);
  };

  return (
    <div
      className={`relative ${className}`}
      onPointerEnter={move}
      onPointerMove={move}
      onPointerLeave={() => setShow(false)}
    >
      {children}
      {createPortal(<AnimatePresence>
        {show && !reduce && (
          <motion.img
            src={image}
            alt=""
            aria-hidden
            className="pointer-events-none fixed z-20 w-96 aspect-[8/5] object-cover object-left-top rounded-lg border border-border/40 bg-background shadow-hover-preview"
            style={position}
            initial={{ opacity: 0, scale: 0.94, rotate: angle * 1.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: angle, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, rotate: angle * 1.25, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>, document.body)}
    </div>
  );
}
