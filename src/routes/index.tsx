import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SelfArt, TopicArt } from "../components/self-art";
import { cards, chapters } from "../lib/self-reading";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Self. — Meet yourself. Again." },
      {
        name: "description",
        content: "A private, illustrative exploration inspired by Vedic astrology.",
      },
      { property: "og:title", content: "Self. — Meet yourself. Again." },
      {
        property: "og:description",
        content: "A mirror, not a prediction.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const sample = cards[0];
  if (!sample) return null;

  return (
    <main>
      <section className="landing-hero page-width">
        <div className="hero-copy">
          <h1>
            Meet yourself.
            <br />
            <span className="serif-word">Again.</span>
          </h1>
          <Link to="/reading" className="button primary large">
            Start <ArrowUpRight size={20} />
          </Link>
          <p className="hero-demo">Illustrative demo · no predictions</p>
        </div>
        <div className="hero-visual">
          <SelfArt />
        </div>
      </section>

      <section className="sample-section page-width" aria-label="Sample reading">
        <article className="sample-card">
          <TopicArt topic={sample.topic} />
          <h2>{sample.title}</h2>
          <p>{sample.body}</p>
        </article>
      </section>

      <section className="chapters-section page-width" aria-label="Reading chapters">
        <div className="chapter-grid">
          {chapters.map((chapter, index) => (
            <Link to="/reading" className={`chapter-tile tone-${chapter.color}`} key={chapter.name}>
              <TopicArt topic={index} />
              <h3>{chapter.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
