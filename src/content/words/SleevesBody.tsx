import { EssayLayout, FootnoteRef } from "@/components/EssayLayout";
import { PartLink } from "./PartLink";

export function SleevesBody() {
  return (
    <EssayLayout
      footnotes={
        <>
          <p data-note-for="1"><sup>1</sup> <a href="https://www.youtube.com/watch?v=gPNdFHSLAeI" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors">youtube.com/watch?v=gPNdFHSLAeI</a></p>
          <p data-note-for="2"><sup>2</sup> Less cursing, less ALL CAPS</p>
          <p data-note-for="3"><sup>3</sup> <a href="https://www.youtube.com/watch?v=RFZZEpNKjg0" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors">youtube.com/watch?v=RFZZEpNKjg0</a></p>
        </>
      }
    >
        <p>
          <PartLink part={1} /> was mostly personal history, and <PartLink part={2} /> was about some of the tools I'd been experimenting with. For Pt 3, I wanted to see if I could build something from scratch.
        </p>

        <p>
          My app, <a href="https://sleeves.app" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-foreground/60 transition-colors">Sleeves</a>, is super simple: you search for albums and mark your favorites or current listens. You can make lists, follow friends, and write reviews. Pretty basic. But I wanted it to work for real, real.<FootnoteRef number={1} />
        </p>

        <p>
          Here's what I used:
        </p>

        <h2 className="heading-section">Lovable</h2>
        <p>
          I tried most of the AI app builders and ended up with Lovable. It's gotten considerably better in the last few months. I spent about $200 on credits and, with some loose wireframes, prompts, and a lot of help from ChatGPT, had something working in a couple of weeks.
        </p>

        <h2 className="heading-section">ChatGPT</h2>
        <p>
          I should probably put more thought into my prompts in general.<FootnoteRef number={2} /> For this project, at least initially, I did. I used ChatGPT throughout the process, particularly for the technical stuff I knew very little about.
        </p>

        <h2 className="heading-section">Supabase</h2>
        <p>
          Lovable integrates with Supabase for Postgres, auth, and storage. I needed a database and a way for people to log in. I rarely have to go into Supabase.
        </p>

        <h2 className="heading-section">Resend</h2>
        <p>
          I wanted people to get a welcome email when they signed up. Lovable suggested Resend. A couple of API keys later, I had it working. I'm still on the free tier.
        </p>

        <h2 className="heading-section">Vercel</h2>
        <p>
          Lovable recommended Vercel for hosting, which was convenient since I already use it for this site.
        </p>

        <h2 className="heading-section">Namecheap</h2>
        <p>
          I bought a domain and pointed the DNS at Vercel (with some help from ChatGPT).
        </p>

        <h2 className="heading-section">GitHub</h2>
        <p>
          I wanted to be able to work on the app outside of Lovable and preferably stop buying credits.
        </p>

        <h2 className="heading-section">Cursor</h2>
        <p>
          I struggled a bit here. I initially couldn't even get the app running locally and needed ChatGPT to help me navigate Git and npm. Once I got it running, I did most of the subsequent work in Cursor.
        </p>

        <p>
          At this point I was using ChatGPT to tell Cursor what to do with code Lovable had written.
        </p>

        <p>
          End of interview!<FootnoteRef number={3} /> I went into this wondering how much of an app I could build myself. I'm not entirely sure what "myself" means anymore, but Sleeves works and I had a lot of fun building it.
        </p>

    </EssayLayout>
  );
}
