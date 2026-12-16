import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Heart,
  List,
  LockKeyhole,
  RotateCcw,
  Share2,
  SkipForward,
  Sparkles,
  X,
} from "lucide-react";
import {
  allCards,
  cards,
  chapters,
  extraCards,
  initialJourney,
  journeySchema,
  rankExtras,
  shareText,
  STORAGE_KEY,
  validateBirth,
  type Feedback,
  type Insight,
  type Journey,
} from "../lib/self-reading";
import { SelfArt, TopicArt } from "./self-art";
import { Modal } from "./self-shell";

type History = {
  index: number;
  extraIndex: number;
  phase: Journey["phase"];
  id: string;
  previous: Feedback | undefined;
};
type DialogName = "menu" | "why" | "clear" | "share" | null;
export function ReadingExperience() {
  const [state, setState] = useState<Journey>(initialJourney);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [dialog, setDialog] = useState<DialogName>(null);
  const [history, setHistory] = useState<History[]>([]);
  const [returnPhase, setReturnPhase] = useState<Journey["phase"]>("portrait");
  const [sharedCard, setSharedCard] = useState<Insight | null>(null);
  const [drag, setDrag] = useState(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const cardRegion = useRef<HTMLElement>(null);
  const extras = state.extraIds
    .map((id) => extraCards.find((c) => c.id === id))
    .filter((c): c is Insight => Boolean(c));
  const isExtra = state.phase === "extras";
  const current = isExtra ? extras[state.extraIndex] : cards[state.index];
  const chapter = chapters[current?.topic ?? Math.floor(state.index / 5)] ?? chapters[0];
  const completed = cards.filter((c) => state.feedback[c.id]).length;
  const answered = Object.values(state.feedback).filter((v) => v !== "skip").length;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = journeySchema.safeParse(JSON.parse(stored));
        if (parsed.success && (parsed.data.consent || !localStorage.getItem(STORAGE_KEY)))
          setState(parsed.data);
      }
    } catch {
      setNotice("Your saved progress couldn’t be read. A fresh session is ready.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      if (state.consent) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch {
      setNotice("Device storage is unavailable. Your progress will stay in this open page only.");
    }
  }, [state, ready]);
  useEffect(() => {
    if (ready) {
      heading.current?.focus();
    }
  }, [state.phase, ready]);
  useEffect(() => {
    if (ready && (state.phase === "cards" || state.phase === "extras")) cardRegion.current?.focus();
  }, [state.index, state.extraIndex, state.phase, ready]);

  const update = (patch: Partial<Journey>) => setState((s) => ({ ...s, ...patch }));
  function start(e: FormEvent) {
    e.preventDefault();
    const problem = validateBirth(state);
    setError(problem);
    if (!problem) update({ phase: "chart", name: state.name.trim(), place: state.place.trim() });
  }
  function respond(feedback: Feedback) {
    if (!current) return;
    setHistory((h) => [
      ...h,
      {
        index: state.index,
        extraIndex: state.extraIndex,
        phase: state.phase,
        id: current.id,
        previous: state.feedback[current.id],
      },
    ]);
    setState((s) => {
      const next = { ...s, feedback: { ...s.feedback, [current.id]: feedback } };
      if (isExtra)
        return {
          ...next,
          extraIndex: Math.min(10, s.extraIndex + 1),
          phase: s.extraIndex === extras.length - 1 ? "portrait" : "extras",
        };
      if (s.index % 5 === 4) return { ...next, phase: "chapterDone" };
      return { ...next, index: s.index + 1 };
    });
    setNotice(
      feedback === "yes"
        ? "Resonates recorded."
        : feedback === "no"
          ? "Not me recorded. Honesty is useful."
          : "Card skipped. You can revisit it.",
    );
  }
  function undo() {
    const last = history.at(-1);
    if (!last) return;
    setState((s) => {
      const feedback = { ...s.feedback };
      if (last.previous) feedback[last.id] = last.previous;
      else delete feedback[last.id];
      return { ...s, index: last.index, extraIndex: last.extraIndex, phase: last.phase, feedback };
    });
    setHistory((h) => h.slice(0, -1));
    setNotice("Last response undone.");
  }
  function bookmark(card: Insight) {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(card.id)
        ? s.bookmarks.filter((id) => id !== card.id)
        : [...s.bookmarks, card.id],
    }));
  }
  function interest(topic: number) {
    setState((s) => ({
      ...s,
      interests: s.interests.includes(topic)
        ? s.interests.filter((t) => t !== topic)
        : [...s.interests, topic],
    }));
  }
  function skipChapter() {
    const end = Math.floor(state.index / 5) * 5 + 4;
    setState((s) => {
      const feedback = { ...s.feedback };
      for (let i = s.index; i <= end; i++) {
        const card = cards[i];
        if (card && !feedback[card.id]) feedback[card.id] = "skip";
      }
      return { ...s, feedback, index: end, phase: "chapterDone" };
    });
    setNotice("Chapter skipped. Revisit it from the chapter menu.");
  }
  function nextChapter() {
    update({
      phase: state.index >= 39 ? "chaptersDone" : "cards",
      index: Math.min(39, state.index + 1),
    });
  }
  function startExtras() {
    const ranked = rankExtras(state.feedback, state.interests);
    update({ extraIds: ranked.map((c) => c.id), extraIndex: 0, phase: "extras" });
    setHistory([]);
  }
  function openCollection(phase: "saved" | "full") {
    setReturnPhase(state.phase);
    update({ phase });
  }
  function clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* Reset in memory even when storage is blocked. */
    }
    setState({ ...initialJourney });
    setHistory([]);
    setDialog(null);
    setError("");
    setNotice("All Self. birth details, feedback and saved cards cleared on this device.");
  }
  async function share(card: Insight) {
    const text = shareText(card);
    setSharedCard(card);
    if (navigator.share) {
      try {
        await navigator.share({ title: "A reflection from Self.", text });
        setNotice("Card shared without birth details.");
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Card copied. No birth details included.");
    } catch {
      setNotice("Copy is unavailable here. Select the text below to share.");
    }
    setDialog("share");
  }
  const topTopics = [...chapters.keys()]
    .map((topic) => ({
      topic,
      yes: cards.filter((c) => c.topic === topic && state.feedback[c.id] === "yes").length,
      no: cards.filter((c) => c.topic === topic && state.feedback[c.id] === "no").length,
    }))
    .sort(
      (a, b) =>
        Number(state.interests.includes(b.topic)) - Number(state.interests.includes(a.topic)) ||
        b.yes - a.yes ||
        a.topic - b.topic,
    );

  return (
    <main className="reading-page page-width">
      <div className="reading-toolbar">
        <span className="demo-badge">
          <span /> ILLUSTRATIVE DEMO
        </span>
        <div>
          <button onClick={() => setDialog("menu")} className="text-link" disabled={!ready}>
            <List size={17} /> Chapters
          </button>
          <button onClick={() => openCollection("saved")} className="text-link" disabled={!ready}>
            <Bookmark size={16} /> Saved ({state.bookmarks.length})
          </button>
          <button onClick={() => setDialog("clear")} className="text-link" disabled={!ready}>
            <RotateCcw size={15} /> Restart
          </button>
        </div>
      </div>
      <p className="reading-disclaimer">
        Not calculated from birth details. No real placements or predictions. You decide what fits.
      </p>
      <div aria-live="polite" role="status" className="status-message">
        {notice}
      </div>
      {state.phase === "form" && (
        <section className="form-layout">
          <div className="form-intro">
            <span className="eyebrow">A NEW CONVERSATION WITH YOURSELF</span>
            <h1 ref={heading} tabIndex={-1}>
              First, a little
              <br />
              about you.
            </h1>
            <p>
              No perfect birth time? No problem.
              <br />
              This is a place to get curious, not get labelled.
            </p>
            <SelfArt small />
            <div className="privacy-note">
              <LockKeyhole size={17} />
              <p>
                Only on your device. Never sent to us.
                <br />
                <strong>Free. No account. No notifications.</strong>
              </p>
            </div>
          </div>
          <form className="birth-form" onSubmit={start} noValidate>
            <h2>Your starting point</h2>
            <p className="form-description">
              These details are for the prototype experience only. The demo cards are the same
              starting set for everyone.
            </p>
            <label htmlFor="name">
              What should we call you? <span>Optional</span>
            </label>
            <input
              id="name"
              autoComplete="given-name"
              maxLength={60}
              placeholder="Your first name"
              value={state.name}
              onChange={(e) => update({ name: e.target.value })}
            />
            <label htmlFor="dob">Date of birth</label>
            <input
              id="dob"
              type="date"
              min="1900-01-01"
              required
              aria-invalid={Boolean(error)}
              value={state.dob}
              onChange={(e) => update({ dob: e.target.value })}
            />
            <label htmlFor="time">Time of birth</label>
            <input
              id="time"
              type="time"
              disabled={state.unknown}
              required={!state.unknown}
              value={state.time}
              onChange={(e) => update({ time: e.target.value })}
            />
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={state.unknown}
                onChange={(e) =>
                  update({ unknown: e.target.checked, time: e.target.checked ? "" : state.time })
                }
              />{" "}
              I don’t know my time
            </label>
            <label htmlFor="place">Birthplace</label>
            <input
              id="place"
              required
              maxLength={120}
              autoComplete="off"
              placeholder="City, country"
              value={state.place}
              onChange={(e) => update({ place: e.target.value })}
            />
            <p className="field-help">
              A simple text entry — no location lookup or chart calculation.
            </p>
            <div className="consent-box">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={state.consent}
                  onChange={(e) => update({ consent: e.target.checked })}
                />{" "}
                Remember my progress on this device
              </label>
              <p>
                Optional. Off by default: this browser session only. If enabled, details and
                responses stay in this browser until you clear them. Avoid on a shared device.
              </p>
            </div>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <button type="submit" className="button primary large full-width" disabled={!ready}>
              Explore the demo <ArrowRight size={18} />
            </button>
            <span className="form-bottom-note">A mirror, not a prediction.</span>
          </form>
        </section>
      )}

      {state.phase === "chart" && (
        <section className="chart-section">
          <span className="eyebrow">BEFORE WE BEGIN</span>
          <h1 ref={heading} tabIndex={-1}>
            {state.name ? `${state.name}, meet a new perspective.` : "Meet a new perspective."}
          </h1>
          <p>A traditional framework. An entirely illustrative journey.</p>
          <div className="chart-layout">
            <div className="chart-panel tone-sage">
              <span className="eyebrow">SAMPLE CHART STRUCTURE</span>
              <svg
                viewBox="0 0 320 320"
                role="img"
                aria-label="Illustrative twelve-house Vedic chart structure with no planetary placements"
              >
                <rect x="20" y="20" width="280" height="280" fill="none" stroke="currentColor" />
                <path
                  d="m20 20 280 280M300 20 20 300M160 20l140 140-140 140L20 160Z"
                  fill="none"
                  stroke="currentColor"
                />
                {[
                  [160, 95],
                  [88, 48],
                  [48, 88],
                  [95, 160],
                  [48, 232],
                  [88, 275],
                  [160, 230],
                  [232, 275],
                  [275, 232],
                  [230, 160],
                  [275, 88],
                  [232, 48],
                ].map(([x, y], i) => (
                  <text key={i} x={x} y={y} textAnchor="middle" fontSize="14" fill="currentColor">
                    {i + 1}
                  </text>
                ))}
              </svg>
              <strong>Structure only · no placements</strong>
              <p>
                Numbers show twelve house areas, not your signs or planets. This chart is not
                calculated.
              </p>
            </div>
            <div className="chart-copy">
              <h2>
                A chart is a lens.
                <br />
                You’re still the whole picture.
              </h2>
              <p>
                In Vedic astrology, twelve houses traditionally represent areas of life. We use
                those themes to organise questions, not to define you.
              </p>
              <ul>
                <li>
                  <Check size={17} /> 8 chapters, 5 distinct cards each
                </li>
                <li>
                  <Check size={17} /> 10 extra cards shaped by your feedback
                </li>
                <li>
                  <Check size={17} /> A final reflection in your own terms
                </li>
              </ul>
              <p>
                Right: resonates. Left: not me. Skip anything. Bookmark what you want to keep. “More
                about this topic” is a separate choice.
              </p>
              <button
                className="button primary large"
                onClick={() => update({ phase: "cards", index: 0 })}
              >
                Begin chapter one <ArrowRight size={18} />
              </button>
              <button className="text-link back-form" onClick={() => update({ phase: "form" })}>
                Edit my details
              </button>
            </div>
          </div>
        </section>
      )}

      {(state.phase === "cards" || state.phase === "extras") && current && (
        <section className="reader-layout">
          <aside className="reader-sidebar">
            <span className="eyebrow">
              {isExtra ? "MADE MORE PERSONAL" : "YOUR EIGHT CHAPTERS"}
            </span>
            <h1 ref={heading} tabIndex={-1}>
              {isExtra ? "A little deeper." : chapter.name}
            </h1>
            <p>
              {isExtra
                ? "Ten additional prompts, ranked by the topics you asked for and your responses — not by your birth details."
                : "Take what feels true. Leave what doesn’t. Your honest response matters more than agreement."}
            </p>
            <div className="progress-label">
              <span>
                {isExtra
                  ? `Extra ${state.extraIndex + 1} of 10`
                  : `Chapter ${current.topic + 1} of 8`}
              </span>
              <span>
                {isExtra ? state.extraIndex : completed}/{isExtra ? 10 : 40}
              </span>
            </div>
            <progress
              value={isExtra ? state.extraIndex : completed}
              max={isExtra ? 10 : 40}
              aria-label="Reading progress"
            />
            {!isExtra && (
              <div className="desktop-chapter-list">
                {chapters.map((c, i) => (
                  <button
                    className={i === current.topic ? "active" : ""}
                    key={c.name}
                    onClick={() => update({ index: i * 5, phase: "cards" })}
                  >
                    <span>0{i + 1}</span>
                    {c.name}
                    <span className="chapter-count">
                      {cards.filter((card) => card.topic === i && state.feedback[card.id]).length}/5
                    </span>
                  </button>
                ))}
              </div>
            )}
            <button
              className={`interest-button ${state.interests.includes(current.topic) ? "selected" : ""}`}
              aria-pressed={state.interests.includes(current.topic)}
              onClick={() => interest(current.topic)}
            >
              <Sparkles size={17} />
              {state.interests.includes(current.topic)
                ? "Topic interest added"
                : "More about this topic"}
              <span>{state.interests.includes(current.topic) ? "✓" : "+"}</span>
            </button>
            <p className="field-help">
              Topic interest is independent of whether this card resonates.
            </p>
            <button className="text-link" onClick={() => setDialog("why")}>
              Why this insight? <ArrowUpRight size={15} />
            </button>
          </aside>
          <div className="reader-stage">
            <section
              ref={cardRegion}
              tabIndex={0}
              aria-label="Insight card. Use left arrow for not me, right arrow for resonates, S to skip, B to bookmark, U to undo."
              className={`insight-card tone-${chapter.color}`}
              style={{ transform: `translateX(${drag}px) rotate(${drag / 35}deg)` }}
              onKeyDown={(e) => {
                if (dialog || e.target !== e.currentTarget) return;
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  respond("yes");
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  respond("no");
                } else if (e.key.toLowerCase() === "s") respond("skip");
                else if (e.key.toLowerCase() === "b") bookmark(current);
                else if (e.key.toLowerCase() === "u") undo();
              }}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest("button")) return;
                pointer.current = { x: e.clientX, y: e.clientY };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (
                  pointer.current &&
                  Math.abs(e.clientX - pointer.current.x) > Math.abs(e.clientY - pointer.current.y)
                )
                  setDrag(e.clientX - pointer.current.x);
              }}
              onPointerUp={(e) => {
                const start = pointer.current;
                pointer.current = null;
                setDrag(0);
                if (start) {
                  const x = e.clientX - start.x,
                    y = e.clientY - start.y;
                  if (Math.abs(x) > 65 && Math.abs(x) > Math.abs(y) * 1.3)
                    respond(x > 0 ? "yes" : "no");
                }
              }}
              onPointerCancel={() => {
                pointer.current = null;
                setDrag(0);
              }}
            >
              <div className="card-meta">
                <span>
                  {isExtra
                    ? "EXTRA REFLECTION"
                    : `0${current.topic + 1} / ${chapter.name.toUpperCase()}`}
                  <br />
                  <span className="card-demo">ILLUSTRATIVE DEMO</span>
                </span>
                <button
                  className="icon-button"
                  aria-label={
                    state.bookmarks.includes(current.id) ? "Remove bookmark" : "Bookmark card"
                  }
                  aria-pressed={state.bookmarks.includes(current.id)}
                  onClick={() => bookmark(current)}
                >
                  <Bookmark
                    size={21}
                    fill={state.bookmarks.includes(current.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>
              <TopicArt topic={current.topic} />
              <span className="card-kind">
                {current.kind === "challenge" ? "A GENTLE CHALLENGE" : "A MOMENT OF REFLECTION"}
              </span>
              <h2 key={current.id}>{current.title}</h2>
              <p>{current.body}</p>
              <div className="practice">
                <span>TRY THIS</span>
                <p>{current.practice}</p>
              </div>
              <div className="card-foot">
                <span>
                  {isExtra ? state.extraIndex + 1 : (state.index % 5) + 1} / {isExtra ? 10 : 5}
                </span>
                <button className="text-link" onClick={() => share(current)}>
                  <Share2 size={15} /> Share card
                </button>
              </div>
            </section>
            <div className="response-buttons">
              <button className="response-button" onClick={() => respond("no")}>
                <X size={22} />
                <span>Not me</span>
                <kbd>←</kbd>
              </button>
              <button className="response-button resonate" onClick={() => respond("yes")}>
                <Heart size={22} />
                <span>Resonates</span>
                <kbd>→</kbd>
              </button>
            </div>
            <div className="reader-secondary">
              <button className="text-link" disabled={history.length === 0} onClick={undo}>
                <RotateCcw size={15} /> Undo
              </button>
              <span>Swipe, use arrow keys, or tap</span>
              <button className="text-link" onClick={() => respond("skip")}>
                Skip card <SkipForward size={15} />
              </button>
            </div>
            {!isExtra && (
              <button className="skip-chapter plain-button" onClick={skipChapter}>
                Skip this chapter
              </button>
            )}
          </div>
        </section>
      )}

      {state.phase === "chapterDone" && (
        <section className="milestone">
          <TopicArt topic={Math.floor(state.index / 5)} />
          <span className="eyebrow">CHAPTER {Math.floor(state.index / 5) + 1} COMPLETE</span>
          <h1 ref={heading} tabIndex={-1}>
            A little more
            <br />
            understanding.
          </h1>
          <p>
            {chapters[Math.floor(state.index / 5)]?.name}:{" "}
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "yes",
              ).length
            }{" "}
            resonated,{" "}
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "no",
              ).length
            }{" "}
            didn’t,{" "}
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "skip",
              ).length
            }{" "}
            skipped.
            <br />
            Every response is welcome.
          </p>
          <button className="button primary large" onClick={nextChapter}>
            {state.index === 39 ? "Finish the eight chapters" : "Next chapter"}
            <ArrowRight size={18} />
          </button>
          <div className="milestone-actions">
            <button
              className="text-link"
              onClick={() => update({ index: Math.floor(state.index / 5) * 5, phase: "cards" })}
            >
              Revisit this chapter
            </button>
            <button className="text-link" disabled={!history.length} onClick={undo}>
              Undo last response
            </button>
          </div>
          <button className="text-link" onClick={() => setDialog("menu")}>
            Choose another chapter
          </button>
        </section>
      )}

      {state.phase === "chaptersDone" && (
        <section className="milestone wide-milestone">
          <span className="eyebrow">EIGHT CHAPTERS. MANY SIDES OF YOU.</span>
          <h1 ref={heading} tabIndex={-1}>
            Follow your curiosity.
          </h1>
          <p>
            You explored {completed} of 40 cards, including skips. Choose any topics you want to go
            deeper into.
            <br />
            Your explicit interests count most; resonance helps rank topics too.
          </p>
          <div className="topic-choices">
            {chapters.map((c, i) => (
              <button
                className={`topic-choice ${state.interests.includes(i) ? "selected" : ""}`}
                key={c.name}
                aria-pressed={state.interests.includes(i)}
                onClick={() => interest(i)}
              >
                <TopicArt topic={i} />
                {c.name}
                <span>{state.interests.includes(i) ? "✓" : "+"}</span>
              </button>
            ))}
          </div>
          <p className="demo-note">
            The next ten include both reflections and gentle challenges, not just flattering
            content. With no feedback, a balanced default order is used.
          </p>
          <button className="button primary large" onClick={startExtras}>
            Explore my 10 extra cards <ArrowRight size={18} />
          </button>
          <div className="milestone-actions">
            <button className="text-link" onClick={() => update({ phase: "portrait" })}>
              Skip extras, see my reflection
            </button>
            <button className="text-link" onClick={() => setDialog("menu")}>
              Revisit chapters
            </button>
          </div>
        </section>
      )}

      {state.phase === "portrait" && (
        <section className="portrait-section">
          <div className="portrait-heading">
            <span className="eyebrow">NOT A LABEL. YOUR OWN LITTLE MIRROR.</span>
            <h1 ref={heading} tabIndex={-1}>
              {state.name ? `${state.name}, in your own words.` : "You, in your own words."}
            </h1>
            <p>
              A reflective portrait based only on your feedback.
              <br />
              <strong>
                Not a validated personality assessment or calculated astrology reading.
              </strong>
            </p>
          </div>
          <div className="portrait-layout">
            <div className="portrait-art tone-sage">
              <SelfArt />
              <span>{answered} honest responses. No fixed identity.</span>
            </div>
            <div className="portrait-content">
              <h2>{answered ? "Here’s what you told us." : "Your story is still open."}</h2>
              <p>
                {answered
                  ? `You marked ${Object.values(state.feedback).filter((v) => v === "yes").length} cards as resonating and ${Object.values(state.feedback).filter((v) => v === "no").length} as not you. Disagreement is part of this reflection, not a score to improve.`
                  : "You haven’t rated any cards yet. We can’t infer anything about you from skips or birth details. You can return whenever you’re curious."}
              </p>
              {topTopics
                .filter((t) => t.yes > 0 || t.no > 0 || state.interests.includes(t.topic))
                .slice(0, 3)
                .map((t) => (
                  <div className="portrait-topic" key={t.topic}>
                    <span className="eyebrow">
                      {state.interests.includes(t.topic)
                        ? "YOU ASKED TO EXPLORE"
                        : "FROM YOUR RESPONSES"}
                    </span>
                    <h3>{chapters[t.topic]?.name}</h3>
                    <p>
                      {t.yes} resonated · {t.no} didn’t.{" "}
                      {state.interests.includes(t.topic)
                        ? "You explicitly chose more about this topic."
                        : "This reflects card responses, not a claim about your personality."}
                    </p>
                  </div>
                ))}
              <h3>A question to carry with you</h3>
              <p>
                Which idea could you try in real life — and what would help you decide if it is
                useful?
              </p>
              <div className="portrait-actions">
                <button className="button primary" onClick={() => openCollection("saved")}>
                  <Bookmark size={17} /> My saved cards ({state.bookmarks.length})
                </button>
                <button className="button secondary" onClick={() => openCollection("full")}>
                  Full reading <ArrowUpRight size={17} />
                </button>
              </div>
              <button
                className="text-link"
                onClick={() => {
                  openCollection("full");
                  setNotice(
                    "Choose Print / save as PDF on the full reading, then select Save as PDF in your browser.",
                  );
                }}
              >
                Print-to-PDF instructions
              </button>
              <div className="milestone-actions">
                <button className="text-link" onClick={() => setDialog("menu")}>
                  Revisit chapters
                </button>
                <button
                  className="text-link"
                  onClick={() =>
                    update({
                      phase: state.extraIds.length ? "extras" : "chaptersDone",
                      extraIndex: 0,
                    })
                  }
                >
                  Revisit extra cards
                </button>
              </div>
            </div>
          </div>
          <div className="data-settings">
            <h3>Your data. Your choice.</h3>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={state.consent}
                onChange={(e) => update({ consent: e.target.checked })}
              />{" "}
              Remember progress on this device
            </label>
            <p>
              {state.consent
                ? "Saved only in this browser until you clear it."
                : "Session only. Closing this browser session clears progress."}{" "}
              No account. No daily notifications.
            </p>
            <button className="text-link" onClick={() => setDialog("clear")}>
              Restart & clear all local data <RotateCcw size={15} />
            </button>
          </div>
        </section>
      )}

      {(state.phase === "saved" || state.phase === "full") && (
        <section className="collection-section">
          <div className="collection-heading">
            <div>
              <span className="eyebrow">ILLUSTRATIVE DEMO · NO BIRTH DETAILS</span>
              <h1 ref={heading} tabIndex={-1}>
                {state.phase === "saved" ? "The ideas you kept." : "Your full reading."}
              </h1>
              <p>
                Authored reflections, not calculated placements. Not a validated personality
                assessment.
              </p>
            </div>
            <div className="collection-actions">
              <button className="button secondary" onClick={() => update({ phase: returnPhase })}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="button primary" onClick={() => window.print()}>
                Print / save as PDF
              </button>
            </div>
          </div>
          <p className="print-help">
            The print dialog lets you choose “Save as PDF”. Birth details are never included.
          </p>
          {state.phase === "saved" && !state.bookmarks.length && (
            <div className="empty-state">
              <Bookmark size={30} />
              <h2>A little space for what matters.</h2>
              <p>No bookmarks yet. Tap the bookmark on any card to keep it here.</p>
              <button
                className="button primary"
                onClick={() => update({ phase: state.dob ? "cards" : "form" })}
              >
                Explore cards <ArrowRight size={16} />
              </button>
            </div>
          )}
          <div className="collection-grid">
            {(state.phase === "saved"
              ? allCards.filter((c) => state.bookmarks.includes(c.id))
              : [...cards, ...extras]
            ).map((c) => (
              <article className={`collection-card tone-${chapters[c.topic]?.color}`} key={c.id}>
                <span className="eyebrow">{chapters[c.topic]?.name} · ILLUSTRATIVE DEMO</span>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
                <p className="collection-practice">
                  <strong>Try this:</strong> {c.practice}
                </p>
                <div className="collection-feedback">
                  Your response:{" "}
                  {state.feedback[c.id] === "yes"
                    ? "Resonates"
                    : state.feedback[c.id] === "no"
                      ? "Not me"
                      : state.feedback[c.id] === "skip"
                        ? "Skipped"
                        : "Not yet rated"}
                </div>
                <div className="collection-card-actions">
                  <button
                    className="text-link"
                    onClick={() => bookmark(c)}
                    aria-pressed={state.bookmarks.includes(c.id)}
                  >
                    <Bookmark size={15} />
                    {state.bookmarks.includes(c.id) ? "Remove bookmark" : "Bookmark"}
                  </button>
                  <button className="text-link" onClick={() => share(c)}>
                    <Share2 size={15} />
                    Share card
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <Modal
        open={dialog === "menu"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="Your chapters"
      >
        <p>Jump ahead, skip or revisit. Existing responses stay until you replace them.</p>
        <div className="chapter-menu">
          {chapters.map((c, i) => (
            <button
              key={c.name}
              onClick={() => {
                update({ phase: "cards", index: i * 5 });
                setDialog(null);
              }}
            >
              <span>0{i + 1}</span>
              <div>
                <strong>{c.name}</strong>
                <small>
                  {cards.filter((card) => card.topic === i && state.feedback[card.id]).length} of 5
                  explored
                </small>
              </div>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
        <div className="menu-bottom">
          <button
            className="button secondary"
            onClick={() => {
              update({ phase: "chaptersDone" });
              setDialog(null);
            }}
          >
            Skip to extra reflections
          </button>
          <button
            className="text-link"
            onClick={() => {
              update({ phase: "portrait" });
              setDialog(null);
            }}
          >
            See my current portrait
          </button>
        </div>
      </Modal>
      <Modal
        open={dialog === "why"}
        onOpenChange={(open) => !open && setDialog(null)}
        title={`A traditional lens: ${chapter.concept}`}
      >
        <TopicArt topic={current?.topic ?? 0} />
        <p>{chapter.explanation}</p>
        <p>
          <strong>Why this card?</strong>{" "}
          {isExtra
            ? "This extra card was selected using topic interest and prior resonance when you began the extra reflections."
            : "This card is part of the same fixed set of forty authored prompts offered to everyone."}
        </p>
        <p>
          This is illustrative demo content. Your date, time and birthplace have not been used to
          calculate a placement. You are free to disagree.
        </p>
      </Modal>
      <Modal
        open={dialog === "clear"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="A fresh start?"
      >
        <p>
          This deletes all Self. birth details, responses, topic interests, bookmarks and progress
          stored in this browser. It cannot be undone.
        </p>
        <div className="dialog-actions">
          <button className="button secondary" onClick={() => setDialog(null)}>
            Keep my progress
          </button>
          <button className="button primary" onClick={clear}>
            Clear all & restart
          </button>
        </div>
      </Modal>
      <Modal
        open={dialog === "share"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="Share a little perspective"
      >
        <p>Only this card is included. No name, date, time, birthplace or personal responses.</p>
        <label htmlFor="share-copy">Card text</label>
        <textarea
          id="share-copy"
          readOnly
          value={sharedCard ? shareText(sharedCard) : ""}
          rows={9}
          onFocus={(e) => e.currentTarget.select()}
        />
        <p className="field-help">Select and copy this text to share wherever you choose.</p>
      </Modal>
    </main>
  );
}
