import { ReactNode, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/* Floating, cursor-following image preview (nelson.co style). Only on fine
   pointers; touch devices and reduced motion just see the wrapped content. */
export function HoverPreview({
  image,
  children,
  className = "",
}: {
  image?: string;
  children: ReactNode;
  className?: string;
}) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });

  if (!image) return <div className={className}>{children}</div>;

  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left + 24);
    y.set(e.clientY - r.top - 90);
  };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        const r = ref.current!.getBoundingClientRect();
        x.jump(e.clientX - r.left + 24);
        y.jump(e.clientY - r.top - 90);
        setShow(true);
      }}
      onPointerMove={move}
      onPointerLeave={() => setShow(false)}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.img
            src={image}
            alt=""
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block w-72 aspect-[8/5] object-cover object-left-top rounded-none border border-border/40 bg-background"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
