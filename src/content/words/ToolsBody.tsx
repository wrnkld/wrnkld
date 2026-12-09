import { EssayLayout, FootnoteRef } from "@/components/EssayLayout";
import { PartLink } from "./PartLink";

export function ToolsBody() {
  return (
    <EssayLayout
      footnotes={
        <>
          <p data-note-for="1"><sup>1</sup> Psychology major = no regrets</p>
          <p data-note-for="2"><sup>2</sup> Shout out Josh Hart</p>
          <p data-note-for="3"><sup>3</sup> Expression Blend somehow more complicated than Photoshop</p>
          <p data-note-for="4"><sup>4</sup> Maybe slightly less</p>
        </>
      }
    >
        <p>
          Every time I log into LinkedIn, a product designer is sharing how they took 
          their MCP server, plugged it into Perplexity, and generated design tokens 
           for Claude 27. Designers have never been short on tools. I'll start with a little
           personal history and then talk through building a real app with AI.
        </p>

        <p>
           Twenty-ish years ago, I taught myself HTML and CSS to land a job<FootnoteRef number={1} /> at
           an agency in Washington, DC, building websites for embassies (Italy, Ecuador,
           Rwanda, Iceland, etc.) in the days of sliced GIFs and IE6.
        </p>

        <p>
           Somewhere in here, I tried architecture school in New Mexico. That... didn't stick.
          I love New Mexico and green chile, but I still have stress dreams about studio crits.
        </p>

        <p>
           I landed at frog design in Austin, Texas, and leaned fully into
           the design side, setting aside the "design technologist" identity. This was
          peak Photoshop — gradients on gradients, shadows on shadows, buttons that 
          looked like Mike and Ikes.<FootnoteRef number={2} />
        </p>

        <p>
          Then I moved to North Carolina and joined another consultancy, building all 
          sorts of products — picture frames, mobile phones, touchscreen insulin devices. 
          We were still deep in Photoshop, but also Illustrator, Flash, and an 
          ever-growing mix of tools.
        </p>

        <p>
          The second third of my career was at big companies — SAS and Red Hat — where 
           I started designing directly in the browser. I took the web skills I already
           had and applied them to Bootstrap, open-source component libraries, HTML, CSS...
          anything that let me design apps that actually worked, even if they didn't 
          always look the way they should.
        </p>

        <p>
          Then came Sketch — the first UI tool that finally felt purpose-built. I'm 
          skipping a whole graveyard of tools here: InVision, Principle (which I loved), 
           Adobe InDesign, Windows Presentation Foundation,<FootnoteRef number={3} /> etc.
        </p>

        <p>
          The final third of my career has been in startups. And Figma. I like Figma 
           as much as the next person<FootnoteRef number={4} /> — it's powerful, it's everywhere,
           and it gets a little more complicated every year.
        </p>

        <p>
           Aside from those years spent working in HTML and CSS, I've mostly made a living
           making pictures of software. Some of those pictures were interactive, but
           someone still had to go build the thing.
        </p>

        <p>
           I'd like to spend less time making pictures of software. More on that in <PartLink part={2} />.
        </p>

    </EssayLayout>
  );
}
