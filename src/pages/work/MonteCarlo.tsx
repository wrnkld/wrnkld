import { DetailLayout } from "@/components/DetailLayout";
import { useState } from "react";
import { useSortedRows } from "@/lib/useSortedRows";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, Plus, Minus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import mcdWrites from "@/assets/montecarlo/mcd-writes.png";
import mcdWrite from "@/assets/montecarlo/mcd-write.png";
import mcdIntegrations from "@/assets/montecarlo/mcd-addint.png";
import mcdJob from "@/assets/montecarlo/mcd-job.png";
import { SankeyDiagram } from "@/components/SankeyDiagram";
import { troubleshootingSankey } from "@/data/troubleshooting";
import { representativeFeedback } from "@/data/customerResearch";
import { pullRequests } from "@/data/monteCarloPullRequests";
import dualAssetSelectorDoc from "@/content/agent-docs/dual-asset-selector.md?raw";
import tableDoc from "@/content/agent-docs/table.md?raw";
import buttonDoc from "@/content/agent-docs/button.md?raw";
import clickableCardDoc from "@/content/agent-docs/clickable-card.md?raw";

const AGENT_DOCS = [
  { title: "button-sizing.md", body: buttonDoc },
  { title: "clickable-card.md", body: clickableCardDoc },
  { title: "dual-asset-selector.md", body: dualAssetSelectorDoc },
  { title: "table-lists.md", body: tableDoc },
];

type PullRequest = (typeof pullRequests)[number];
type Feedback = (typeof representativeFeedback)[number];
type PullRequestSortField = "order" | "title" | "files" | "additions" | "deletions";
type FeedbackSortField = "customer" | "role" | "studies";

function SortHeader<Field extends string>({
  field,
  onSort,
  children,
}: {
  field: Field;
  onSort: (field: Field) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
    >
      {children}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  );
}

export default function MonteCarlo() {
  const { sortedRows: sortedPullRequests, handleSort } = useSortedRows<PullRequest, PullRequestSortField>(
    pullRequests,
    "order",
    "desc",
  );
  const { sortedRows: sortedFeedback, handleSort: handleFeedbackSort } = useSortedRows<Feedback, FeedbackSortField>(
    representativeFeedback,
    "customer",
  );

  return (
    <DetailLayout caseStudy title="Monte Carlo AI">
      <p className="lead">
        Monte Carlo helps data teams detect, investigate, and resolve data quality issues across their data and AI systems.
      </p>

      <h2 className="heading-project">Role</h2>
      <p className="text-body">
        Joined as founding designer and built the design function while remaining hands-on across the product. Partnered with founders, product, and engineering to shape the platform, hired and mentored designers, and established research and design-system practices.
      </p>

      <h2 className="heading-project">Understanding adoption</h2>
      <p className="text-body">
        Analyzed troubleshooting agent usage across 470 paying customers over two months. Nearly half never used the agent, while only 21 enabled automatic runs. The analysis highlighted opportunities to improve adoption and encourage more sustained usage.
      </p>
      <figure className="full-bleed overflow-x-auto touch-auto">
        <SankeyDiagram data={troubleshootingSankey} label="TSA usage: 470 paying customers split into 228 who didn't run TSA and 242 who did; those 242 split into 86 below three monthly runs, 52 using all three free runs, 83 manual users above three runs, and 21 with automatic runs on." />
      </figure>

      <h2 className="heading-project">Query performance</h2>
      <p className="text-body">
        Designed investigation workflows that connect query costs, latency, execution history, and AI-generated analysis across Snowflake, dbt, Airflow, and Looker.
      </p>

      <div className="full-bleed">
        <img src={mcdWrites} alt="Monte Carlo write queries overview showing total credits and query performance trends" className="w-full h-auto border border-border/40" />
      </div>

      <div className="full-bleed">
        <img src={mcdWrite} alt="Monte Carlo write query detail with observability agent explaining performance" className="w-full h-auto border border-border/40" />
      </div>

      <h2 className="heading-project">Design engineer</h2>
      <p className="text-body">
        Contributed directly to the production frontend through AI-assisted development, with more than 300 closed pull requests spanning AI workflows, product features, design systems, accessibility, and UX improvements.
      </p>

      <div className="full-bleed border-y border-border/70 overflow-hidden table-gutter">
        <Table>
          <TableHeader>
            <TableRow className="surface-tint-hover border-b-border/70">
              <TableHead className="w-[90px] hidden md:table-cell">
                <SortHeader onSort={handleSort} field="order">PR</SortHeader>
              </TableHead>
              <TableHead>
                <SortHeader onSort={handleSort} field="title">Title</SortHeader>
              </TableHead>
              <TableHead className="text-right w-[90px] hidden md:table-cell">
                <SortHeader onSort={handleSort} field="files">Files</SortHeader>
              </TableHead>
              <TableHead className="text-right w-[70px] hidden md:table-cell">
                <SortHeader onSort={handleSort} field="additions">Added</SortHeader>
              </TableHead>
              <TableHead className="text-right w-[70px] hidden md:table-cell">
                <SortHeader onSort={handleSort} field="deletions">Removed</SortHeader>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedPullRequests.map((pr) => (
              <TableRow key={pr.order} className="border-b border-border/70 transition-colors surface-tint-hover">
                <TableCell className="text-muted-foreground tabular-nums hidden md:table-cell">{pr.id === null ? "—" : `#${pr.id}`}</TableCell>
                <TableCell className="text-foreground">{pr.title}</TableCell>
                <TableCell className="text-right text-muted-foreground tabular-nums whitespace-nowrap hidden md:table-cell">
                  {pr.files}
                </TableCell>
                <TableCell className="text-right tabular-nums whitespace-nowrap text-additions w-[70px] hidden md:table-cell">
                  +{pr.additions}
                </TableCell>
                <TableCell className="text-right tabular-nums whitespace-nowrap text-deletions w-[70px] hidden md:table-cell">
                  −{pr.deletions}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 className="heading-project">Design system for agents</h2>
      <p className="text-body">
        Translated our design system into structured Markdown guidance for AI coding agents, defining component usage, interaction rules, and implementation constraints so AI-generated interfaces follow established product patterns.
      </p>

      <div className="full-bleed border-t border-border/70 not-prose">
        {AGENT_DOCS.map((doc) => (
          <AgentDocRow key={doc.title} title={doc.title} body={doc.body} />
        ))}
      </div>

      <h2 className="heading-project">Integrations</h2>
      <p className="text-body">
        Designed a unified framework for connecting data warehouses, orchestration tools, repositories, BI platforms, and incident-response systems.
      </p>

      <div className="full-bleed">
        <img src={mcdIntegrations} alt="Monte Carlo add integration page showing integration categories and popular connections" className="w-full h-auto border border-border/40" />
      </div>

      <div className="full-bleed">
        <img src={mcdJob} alt="Monte Carlo job performance view showing run time trends and failure tracking for dbt jobs" className="w-full h-auto border border-border/40" />
      </div>

      <h2 className="heading-project">Customer advisory board</h2>
      <p className="text-body">
        Built a customer advisory board and a lightweight research practice to keep design decisions grounded in real usage. Ran structured interviews, feedback sessions, and quarterly reviews with data teams, then turned those insights into roadmap input, clearer prioritization, and tighter product–design–engineering alignment.
      </p>

      <div className="full-bleed border-y border-border/70 overflow-hidden table-gutter">
        <Table>
          <TableHeader>
            <TableRow className="surface-tint-hover border-b-border/70">
              <TableHead className="w-[180px]">
                <SortHeader onSort={handleFeedbackSort} field="customer">Customer</SortHeader>
              </TableHead>
              <TableHead className="w-[160px]">
                <SortHeader onSort={handleFeedbackSort} field="role">Role</SortHeader>
              </TableHead>
              <TableHead className="text-right w-[90px]">
                <SortHeader onSort={handleFeedbackSort} field="studies">Studies</SortHeader>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedFeedback.map((fb) => (
              <TableRow key={fb.id} className="border-b border-border/70 transition-colors surface-tint-hover">
                <TableCell className="text-foreground">{fb.customer}</TableCell>
                <TableCell className="text-muted-foreground">{fb.role}</TableCell>
                <TableCell className="text-right text-muted-foreground tabular-nums whitespace-nowrap">{fb.studies}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

    </DetailLayout>
  );
}

function MarkdownDoc({ source }: { source: string }) {
  return (
    <pre className="font-mono text-sm text-foreground leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
      {source}
    </pre>
  );
}

function AgentDocRow({ title, body }: { title: string; body: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border/70">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-5 md:px-10 xl:px-16 py-4 text-base flex items-baseline justify-between gap-4 transition-colors surface-tint-hover"
      >
        <span className="text-foreground font-mono">{title}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "minus" : "plus"}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            {open ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-5 md:px-10 xl:px-16 pb-10 pt-2">
              <MarkdownDoc source={body} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
