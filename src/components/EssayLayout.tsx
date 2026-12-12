import { ReactNode, useLayoutEffect, useRef } from "react";

interface EssayLayoutProps {
  children: ReactNode;
  /** Notes for the narrow right rail, each `<p data-note-for="n">`; omitted when an essay has none. */
  footnotes?: ReactNode;
}

const NOTE_GAP = 12;

export function FootnoteRef({ number }: { number: number }) {
  return <sup data-note={number} className="text-muted-foreground">{number}</sup>;
}

/** On wide screens, places each note level with its marker line, pushing down to avoid overlap. */
export function EssayLayout({ children, footnotes }: EssayLayoutProps) {
  const proseRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prose = proseRef.current;
    const rail = railRef.current;
    if (!prose || !rail) return;
    const wide = window.matchMedia("(min-width: 1024px)");

    const place = () => {
      const notes = Array.from(rail.querySelectorAll<HTMLElement>("[data-note-for]"));
      if (!wide.matches) {
        rail.style.height = "";
        notes.forEach((n) => { n.style.position = ""; n.style.top = ""; });
        return;
      }
      const railTop = rail.getBoundingClientRect().top;
      let floor = 0;
      notes.forEach((note) => {
        const marker = prose.querySelector<HTMLElement>(`[data-note="${note.dataset.noteFor}"]`);
        const target = marker ? marker.getBoundingClientRect().top - railTop - 4 : floor;
        const top = Math.max(target, floor);
        note.style.position = "absolute";
        note.style.top = `${top}px`;
        floor = top + note.offsetHeight + NOTE_GAP;
      });
      rail.style.height = `${floor}px`;
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(prose);
    wide.addEventListener("change", place);
    document.fonts?.ready.then(place);
    return () => { ro.disconnect(); wide.removeEventListener("change", place); };
  }, []);

  if (!footnotes) {
    return <article className="essay-prose text-body space-y-6">{children}</article>;
  }

  return (
    <article className="essay-layout text-body">
      <div ref={proseRef} className="essay-prose space-y-6">{children}</div>
      <aside ref={railRef} className="essay-notes text-meta">
        <div className="space-y-2 border-t border-border/70 pt-4 lg:border-0 lg:pt-0">{footnotes}</div>
      </aside>
    </article>
  );
}
