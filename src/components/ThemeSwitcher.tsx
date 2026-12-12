import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { THEMES, applyTheme, currentTheme, themeIndexAt } from "@/lib/theme";

/** Horizontal padding inside the track, in px (matches `px-1`). */
const INSET = 4;

/** A small pill of four dots; the ball sits on the active theme and can be
 *  dragged, clicked, or moved with the arrow keys. */
export function ThemeSwitcher() {
  const [index, setIndex] = useState(() => THEMES.findIndex((t) => t.id === currentTheme()));
  const track = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const dragging = useRef(false);

  const select = (next: number) => {
    if (next === index) return;
    setIndex(next);
    applyTheme(THEMES[next].id);
  };

  const selectAt = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    select(themeIndexAt(event.clientX - rect.left, rect.width, INSET));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = THEMES.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    dots.current[next]?.focus();
  };

  return (
    <div
      ref={track}
      role="radiogroup"
      aria-label="Color theme"
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        selectAt(event);
      }}
      onPointerMove={(event) => dragging.current && selectAt(event)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className="relative grid h-6 w-[89.333333px] shrink-0 cursor-pointer touch-pan-y select-none grid-cols-4 rounded-full bg-muted px-1"
    >
      {THEMES.map((theme, i) => (
        <Button
          key={theme.id}
          ref={(node) => { dots.current[i] = node; }}
          role="radio"
          aria-checked={i === index}
          aria-label={`${theme.name} theme`}
          tabIndex={i === index ? 0 : -1}
          onClick={() => select(i)}
          className="flex h-full items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <span
            className="h-2 w-2 rounded-full opacity-30"
            style={{ backgroundColor: `hsl(var(--swatch-${theme.id}))` }}
          />
        </Button>
      ))}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,background-color] duration-200 ease-out motion-reduce:transition-none"
        style={{
          left: `calc(${INSET}px + (100% - ${INSET * 2}px) * ${(index + 0.5) / THEMES.length})`,
          backgroundColor: `hsl(var(--swatch-${THEMES[index].id}))`,
        }}
      />
    </div>
  );
}
