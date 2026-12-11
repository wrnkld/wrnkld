import { Link } from "react-router-dom";
import { EssayLayout, FootnoteRef } from "@/components/EssayLayout";

export function FourShortStoriesBody() {
  return (
    <EssayLayout
      footnotes={
        <>
          <p data-note-for="1"><sup>1</sup> It's literally my only hobby.</p>
          <p data-note-for="2"><sup>2</sup> Her three short story collections (<em>Mouthful of Birds</em>, <em>Seven Empty Houses</em> and <em>Good and Evil</em>) are all excellent.</p>
          <p data-note-for="3"><sup>3</sup> I came across an old New York Times review that actually went to the trouble of counting how many times Braverman used the word blue.</p>
        </>
      }
    >
      <p>
        I read a lot of <Link to="/about/books" className="text-foreground hover:text-foreground/60 transition-colors">books</Link>,<FootnoteRef number={1} /> almost exclusively fiction, and probably more short story collections than the average bird. Ever since I was an impressionable teenager reading Raymond Carver, I've been reading a steady diet of George Saunders, David Gates, Thom Jones and Flannery O'Connor. More recently, I've become a huge fan of Samanta Schweblin.<FootnoteRef number={2} />
      </p>

      <p>This year, in fairly close succession, I read four collections, each with a particular story that knocked me out.</p>

      <h2 className="heading-project">“The Chaser” by Torrey Peters</h2>
      <p className="text-meta">From Stag Dance (2025)</p>

      <p>
        I didn't particularly love the title story in this collection, but I loved “The Chaser,” about a kid at a Quaker boarding school who develops an attraction to his roommate. He has a lot of conflicting feelings about this boy and his own sexuality, all of which eventually come to a head in a pretty violent scene involving a pig. The emotions in this story are raw, complicated and moving.
      </p>

      <h2 className="heading-project">“A Manual for Cleaning Women” by Lucia Berlin</h2>
      <p className="text-meta">From A Manual for Cleaning Women (2015)</p>

      <p>I've owned this book for a couple of years but had barely dipped into it. One of the things I love about Berlin is her sense of place, whether it's Albuquerque, Santiago, Chile, or Berkeley, California.</p>

      <p>The title story moves at a remarkably rapid clip from house to house, with bus rides in between, interspersing practical tips for cleaning women with these incredibly brief glimpses into the lives of the people whose houses she's cleaning. It's amazing how much you learn about these people in a sentence or two.</p>

      <h2 className="heading-project">“Tall Tales from the Mekong Delta” by Kate Braverman</h2>
      <p className="text-meta">From Squandering the Blue (1990)</p>

      <p>I found this collection a little samey. A lot of troubled women, a lot of drinking and cocaine, and an almost absurd amount of blue and green.<FootnoteRef number={3} /></p>

      <p>That said, I absolutely loved this story. A woman on her way to an AA meeting is approached by a guy named Lenny, and what follows is a series of increasingly unnerving interactions between the two. Lenny is such a vividly drawn character. At no point did I have any idea where this story was going, and the ending is great.</p>

      <h2 className="heading-project">“Superstition” by Sarah Braunstein</h2>
      <p className="text-meta">From Baby in a Box (2026)</p>

      <p>Braunstein's stories are all of a piece, in a good way, and almost all of them are great. My favorite was probably “Superstition,” which, unlike much of the collection, centers on a teenage boy. Two boys start selling things on eBay, inventing elaborate histories for otherwise unremarkable objects. The story ends on a literal cliffhanger.</p>
    </EssayLayout>
  );
}