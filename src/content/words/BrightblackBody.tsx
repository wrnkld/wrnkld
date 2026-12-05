import { EssayLayout } from "@/components/EssayLayout";

function FootnoteRef({ number }: { number: number }) {
  return <sup data-note={number} className="text-muted-foreground">{number}</sup>;
}

export function BrightblackBody() {
  return (
    <EssayLayout
      footnotes={
        <p data-note-for="1"><sup>1</sup> The Lowdown, the Ethan Hawke show</p>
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
        watched yet. This led me to an interview on Aquarium Drunkard.
      </p>
    </EssayLayout>
  );
}
