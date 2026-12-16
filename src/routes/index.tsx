import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MoveHorizontal } from "lucide-react";
import { SelfArt, TopicArt } from "../components/self-art";
import { chapters } from "../lib/self-reading";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Self. — Meet yourself. Again." },
      {
        name: "description",
        content:
          "A thoughtful, interactive exploration inspired by Vedic astrology. Free, private and explicitly illustrative.",
      },
      { property: "og:title", content: "Self. — Meet yourself. Again." },
      {
        property: "og:description",
        content: "Ancient perspective. A new conversation with yourself.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <main>
      <section className="landing-hero page-width">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-star">✳</span> ANCIENT WISDOM. NEW PERSPECTIVE.
          </div>
          <h1>
            Meet yourself.
            <br />
            <span className="serif-word">Again.</span>
          </h1>
          <p className="hero-description">
            You’re more than a sun sign.
            <br />
            Discover the patterns, possibilities, and little
            <br className="desktop-break" /> contradictions that make you, <em>you.</em>
          </p>
          <Link to="/reading" className="button primary large">
            Let’s meet you <ArrowUpRight size={20} />
          </Link>
          <div className="hero-reassurance">
            <span>
              <Check size={13} /> Always free
            </span>
            <span>
              <Check size={13} /> No account
            </span>
            <span>
              <Check size={13} /> Just for you
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <span className="art-note top-note">
            A LITTLE COSMIC.
            <br />A LOT HUMAN.
          </span>
          <SelfArt />
          <span className="art-note bottom-note">
            NOT A LABEL.
            <br />A NEW LENS.
          </span>
        </div>
      </section>
      <div className="manifesto-strip">
        <span>A mirror, not a prediction.</span>
        <span className="strip-star">✳</span>
        <span>Take what resonates. Leave what doesn’t.</span>
        <span className="strip-star">✳</span>
        <span>You’re the expert on you.</span>
      </div>
      <section className="intro-section page-width" id="how-it-works">
        <div className="section-intro">
          <span className="eyebrow">SELF-DISCOVERY, NOT FORTUNE-TELLING</span>
          <h2>
            Old wisdom.
            <br />
            An open mind.
          </h2>
          <p>
            Inspired by Vedic astrology. Made for real life.
            <br />A reading you don’t just read — you respond to.
          </p>
          <p className="demo-note">
            This is an illustrative experience, not a birth-chart calculation. Your details never
            determine the insights.
          </p>
        </div>
        <div className="steps">
          <div className="step">
            <span className="step-number">01</span>
            <div>
              <h3>Start with your story</h3>
              <p>
                A few birth details, kept on your device.
                <br />
                No sign-ups. No cosmic prerequisites.
              </p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">02</span>
            <div>
              <h3>Find what feels like you</h3>
              <p>
                Explore 8 chapters. Swipe right if it resonates,
                <br />
                left if it doesn’t. There’s no wrong answer.
              </p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">03</span>
            <div>
              <h3>Make the reflection your own</h3>
              <p>
                Your responses shape what you see next.
                <br />
                Keep the insights you want to come back to.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sample-section page-width" id="sample-reading">
        <div className="sample-copy">
          <span className="eyebrow">A LITTLE PREVIEW</span>
          <h2>
            Does this
            <br />
            sound like you?
          </h2>
          <p>
            Not every insight will fit. That’s the point.
            <br />
            You decide what belongs in your story.
          </p>
          <Link to="/reading" className="text-link">
            Explore your reading <ArrowRight size={17} />
          </Link>
          <span className="sample-disclaimer">ILLUSTRATIVE DEMO · NOT CALCULATED</span>
        </div>
        <div className="sample-card">
          <div className="card-meta">
            01 / THE REAL YOU <span>✳</span>
          </div>
          <TopicArt topic={0} />
          <h3>
            You don’t have
            <br />
            to be one thing.
          </h3>
          <p>
            The version of you that seeks stability can coexist with the one that wants to begin
            again. Complexity isn’t a flaw to resolve.
          </p>
          <div className="sample-card-bottom">
            <MoveHorizontal size={18} />
            <span>A little reflection. A little recognition.</span>
          </div>
        </div>
      </section>
      <section className="chapters-section page-width">
        <div className="chapters-heading">
          <div>
            <span className="eyebrow">THE MANY SIDES OF YOU</span>
            <h2>One you. Eight chapters.</h2>
          </div>
          <p>
            From your inner world to your bigger picture.
            <br />A little more understanding, one card at a time.
          </p>
        </div>
        <div className="chapter-grid">
          {chapters.map((c, i) => (
            <Link to="/reading" className={`chapter-tile tone-${c.color}`} key={c.name}>
              <div className="tile-top">
                <span>0{i + 1}</span>
                <ArrowUpRight size={17} />
              </div>
              <TopicArt topic={i} />
              <h3>{c.name}</h3>
              <span>5 moments of reflection</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="closing-section page-width">
        <span className="eyebrow">NO FIXED DESTINY. JUST A FRESH PERSPECTIVE.</span>
        <h2>There’s more to you.</h2>
        <Link to="/reading" className="button primary large">
          Let’s find out <ArrowUpRight size={19} />
        </Link>
        <p>Private by design. Curious by nature.</p>
      </section>
    </main>
  );
}
