import { EssayLayout, FootnoteRef } from "@/components/EssayLayout";
import { SlackerGifGallery } from "@/components/SlackerGifGallery";

export function SlackerBody() {
  return (
    <>
    <EssayLayout
      footnotes={
        <p data-note-for="1"><sup>1</sup> I think four people have asked me about it.</p>
      }
    >
      <p>
        People often ask me about my LinkedIn bio: "I should have stayed at the bus station."<FootnoteRef number={1} />
      </p>

      <p>It's a line from the opening scene of Slacker (1991), the greatest movie ever made.</p>

      <p>
        Richard Linklater is in the back of a cab talking about alternate realities — how every decision we make might branch off into another version of our lives.
      </p>

      <p>
        The movie itself follows a similar logic. We follow someone around Austin for a few minutes until they encounter someone else, and then we follow that person. There's no plot.
      </p>

      <p>
        I used to live in Austin, a city where everyone seems to be nostalgic for some earlier version of Austin. Even when we lived there, people talked about how much better it was ten or twenty years earlier.
      </p>

      <p>
        I love Richard Linklater, in part because he seems to make whatever he feels like making. I'm also still a little annoyed that Boyhood lost Best Picture to Birdman (I hated that movie).
      </p>

      <p>
        We actually stumbled across the filming of Boyhood outside BookPeople in Austin in 2005, when Mason and his sister were lining up for the midnight release of a Harry Potter book. Of course, we had no idea what they were filming at the time.
      </p>

      <p>Anyway, I made myself a little library of Slacker GIFs. Feel free to use them in a professional setting.</p>
    </EssayLayout>
    <SlackerGifGallery />
    </>
  );
}