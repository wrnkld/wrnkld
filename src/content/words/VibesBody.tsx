
import { EssayLayout } from "@/components/EssayLayout";
import { PartLink } from "./PartLink";

export function VibesBody() {
  return (
    <EssayLayout>
        <p>
          <PartLink part={1} /> was probably too much information about my history with design 
          tools. Pt 2 is about the new ones.
        </p>

        <p>
          Like most designers right now, I've been playing around with Bolt, v0,
          Lovable, etc. They're genuinely impressive. I can spend a lot less time
          in Figma drawing pictures of things I want to click on.
        </p>

        <p>
          I've run into two problems pretty quickly.
        </p>

        <p>
          Most of these tools generate <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors">Tailwind</a> + <a href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors">shadcn</a>-based
          UIs. There are plenty of similarities between those components and our
          internal component library, but I can't do much with the actual code.
          So I've built a cool prototype... now what? Some of these tools let you
          reference existing components, with mixed results.
        </p>

        <p>
          The other problem is how much of our existing app I end up rebuilding.
          If I want to prototype a new flow in Lovable, I need enough of our app
          in Lovable to make that flow work. The next time I want to explore
          something, I'll probably build on whatever I built last. Before long
          I'm maintaining a second version of our app.
        </p>

        <p>
          Despite these issues, I'd generally rather be working in these tools
          than in Figma.
        </p>

        <p>A few predictions:</p>

        <ol className="list-decimal pl-6 space-y-2">
          <li>AI app builders get better at dealing with Git, deploys, and existing component libraries (Mantine, Material UI, Radix, Chakra).</li>
          <li>I spend less time in the terminal dealing with Bash, npm, nvm — things I do not understand and would like to continue not understanding.</li>
          <li>The apps we're able to build with these tools keep getting better.</li>
          <li>Design, product, and engineering roles continue to evolve.</li>
        </ol>

        <p>
          In the meantime, I wanted to see if I could build an actual app myself
          (<PartLink part={3} /> soon).
        </p>
    </EssayLayout>
  );
}
