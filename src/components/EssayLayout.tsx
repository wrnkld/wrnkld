import { ReactNode } from "react";

interface EssayLayoutProps {
  children: ReactNode;
  /** Endnotes for the narrow right rail; omitted when an essay has none. */
  footnotes?: ReactNode;
}

export function EssayLayout({ children, footnotes }: EssayLayoutProps) {
  if (!footnotes) {
    return <article className="text-body space-y-6">{children}</article>;
  }

  return (
    <article className="essay-layout text-body">
      <div className="essay-prose space-y-6">{children}</div>
      <aside className="essay-notes space-y-2 border-t border-border/70 pt-4 text-meta">
        {footnotes}
      </aside>
    </article>
  );
}
