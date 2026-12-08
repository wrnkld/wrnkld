import { EssayLayout, FootnoteRef } from "@/components/EssayLayout";

export function BrightblackBody() {
  return (
    <EssayLayout
      footnotes={
        <>
          <p data-note-for="1"><sup>1</sup> <a href="https://www.youtube.com/watch?v=UdigxGFhmFk" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors break-all">youtube.com/watch?v=UdigxGFhmFk</a></p>
          <p data-note-for="2"><sup>2</sup> Lots of JJ Cale and Waylon Jennings.</p>
          <p data-note-for="3"><sup>3</sup> I don't own a CD player. Maybe I can borrow my son's car.</p>
          <p data-note-for="4"><sup>4</sup> Even I can type 40 words in five minutes.</p>
        </>
      }
    >
      <p>
        I spent part of my weekend entering the lyrics to a 2004 record into
        Genius.com. The record wasn't listed on the site. I'm not entirely sure
        who I'm doing this for.
      </p>

      <p>Brightblack Morning Light made three proper records:</p>

      <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
        <li>Ala.Cali.Tucky (2004)</li>
        <li>Brightblack Morning Light (2006)</li>
        <li>Motion to Rejoin (2008)</li>
      </ul>

      <p>
        The latter two were released on Matador. I don't remember how I stumbled
        across them, but I was buying a lot of Matador records around that time.
        I do remember hearing the self-titled record and thinking I'd never heard
        anything quite like it.
      </p>

      <p>
        There are plenty of records I've listened to hundreds of times, but very
        few that continue to surprise and move me twenty years later. This is one
        of them.
      </p>

      <p>
        There was something a little mysterious about the band. I loved the
        artwork, the names (Nabob and Rabob), the lyrics about blankets and stars
        and water. I used to live in New Mexico, so that connection appealed to
        me too.
      </p>

      <p>
        A friend recently told me that one of their songs<FootnoteRef number={1} />{" "}
        was used in an episode of The Lowdown, the Ethan Hawke show I haven't
        watched yet. This led me to an interview on Aquarium Drunkard with Sterlin
        Harjo (who also made Reservation Dogs) about the music in the show.<FootnoteRef number={2} />
      </p>

      <p>
        Harjo mentioned that he'd actually wanted to use something from their
        first record.
      </p>

      <p>
        Ala.Cali.Tucky is long out of print, and I couldn't find it on any
        streaming service. My only copy was an MP3 I'd ripped from YouTube. For a
        band I love this much, I knew embarrassingly little about it.
      </p>

      <p>
        So I ordered a CD from someone in Berlin on eBay.<FootnoteRef number={3} />
      </p>

      <p>
        It arrived in a cardboard sleeve (so much better than jewel cases),
        complete with lyrics. The lyrics are exactly what you'd expect if you've
        listened to the band — some relatively sparse, stonery poetry about
        nature.
      </p>

      <p>
        Which brings me back to Genius.com. There was something satisfying and a
        little old-school about adding something to the internet that wasn't there
        before. Even if Genius made me wait five minutes between submitting
        songs.<FootnoteRef number={4} />
      </p>

      <p>Anyway, I really love this band.</p>
    </EssayLayout>
  );
}
