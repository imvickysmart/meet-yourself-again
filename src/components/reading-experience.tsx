import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Heart,
  Info,
  List,
  LockKeyhole,
  MoveHorizontal,
  Plus,
  Printer,
  RotateCcw,
  Share2,
  SkipForward,
  Sparkles,
  UserRound,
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
import { IconButton, Modal } from "./self-shell";

type History = {
  index: number;
  extraIndex: number;
  phase: Journey["phase"];
  id: string;
  previous: Feedback | undefined;
};
type DialogName = "menu" | "deep" | "clear" | "share" | null;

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
  const resonated = Object.values(state.feedback).filter((v) => v === "yes").length;
  const notMe = Object.values(state.feedback).filter((v) => v === "no").length;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = journeySchema.safeParse(JSON.parse(stored));
        if (parsed.success && (parsed.data.consent || !localStorage.getItem(STORAGE_KEY)))
          setState(parsed.data);
      }
    } catch {
      setNotice("Saved progress could not be read. A fresh session is ready.");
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
      setNotice("Storage is unavailable. Progress will remain in this open page only.");
    }
  }, [state, ready]);

  useEffect(() => {
    if (ready) heading.current?.focus();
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
    setNotice(feedback === "yes" ? "Resonates." : feedback === "no" ? "Not me." : "Skipped.");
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
    setNotice("Undone.");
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
    setNotice("Chapter skipped.");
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
    setNotice("Local data cleared.");
  }

  async function share(card: Insight) {
    const text = shareText(card);
    setSharedCard(card);
    if (navigator.share) {
      try {
        await navigator.share({ title: "A reflection from Self.", text });
        setNotice("Card shared.");
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Card copied.");
    } catch {
      setNotice("Copy is unavailable. Select the text below.");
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
        <p className="reading-disclaimer">Illustrative demo · not calculated from birth details</p>
        <div className="toolbar-actions">
          <IconButton label="Chapters" onClick={() => setDialog("menu")} disabled={!ready}>
            <List size={19} />
          </IconButton>
          <IconButton
            label={`Open ${state.bookmarks.length} saved cards`}
            onClick={() => openCollection("saved")}
            disabled={!ready}
          >
            <Bookmark size={18} />
            <span className="toolbar-count" aria-hidden="true">
              {state.bookmarks.length}
            </span>
          </IconButton>
          <IconButton label="Restart and clear data" onClick={() => setDialog("clear")} disabled={!ready}>
            <RotateCcw size={17} />
          </IconButton>
        </div>
      </div>
      <div aria-live="polite" role="status" className="status-message">
        {notice}
      </div>

      {state.phase === "form" && (
        <section className="form-layout">
          <div className="form-intro">
            <h1 ref={heading} tabIndex={-1}>
              Your details.
            </h1>
            <div className="privacy-note">
              <LockKeyhole size={17} />
              <p>Only on this device.</p>
            </div>
          </div>
          <form className="birth-form" onSubmit={start} noValidate>
            <label htmlFor="name">
              Name <span>Optional</span>
            </label>
            <input
              id="name"
              autoComplete="given-name"
              maxLength={60}
              placeholder="First name"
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
            <label htmlFor="time">Birth time</label>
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
              />
              I don’t know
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
            <div className="consent-box">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={state.consent}
                  onChange={(e) => update({ consent: e.target.checked })}
                />
                Save on this device
              </label>
              <p>Off: session only. On: saved here until cleared.</p>
            </div>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <button type="submit" className="button primary large full-width" disabled={!ready}>
              Continue <ArrowRight size={18} />
            </button>
          </form>
        </section>
      )}

      {state.phase === "chart" && (
        <section className="chart-section">
          <h1 ref={heading} tabIndex={-1}>
            A lens, not a label.
          </h1>
          <div className="chart-layout">
            <div className="chart-panel tone-sage">
              <svg
                viewBox="0 0 320 320"
                role="img"
                aria-label="Illustrative twelve-house chart structure with no planetary placements"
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
              <strong>Sample structure · no placements</strong>
            </div>
            <div className="chart-copy">
              <p>40 cards, then 10 shaped by your feedback.</p>
              <button
                className="button primary large"
                onClick={() => update({ phase: "cards", index: 0 })}
              >
                Begin <ArrowRight size={18} />
              </button>
              <IconButton label="Edit details" className="back-form" onClick={() => update({ phase: "form" })}>
                <ArrowLeft size={18} />
              </IconButton>
            </div>
          </div>
        </section>
      )}

      {(state.phase === "cards" || state.phase === "extras") && current && (
        <section className="reader-layout">
          <aside className="reader-sidebar">
            <h1 ref={heading} tabIndex={-1}>
              {isExtra ? "Extra cards" : chapter.name}
            </h1>
            <div className="progress-label">
              <span>
                {isExtra ? state.extraIndex + 1 : state.index + 1}/{isExtra ? 10 : 40}
              </span>
            </div>
            <progress
              value={isExtra ? state.extraIndex + 1 : state.index + 1}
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
                    {c.name}
                  </button>
                ))}
              </div>
            )}
            <button
              className={`interest-button ${state.interests.includes(current.topic) ? "selected" : ""}`}
              aria-pressed={state.interests.includes(current.topic)}
              onClick={() => interest(current.topic)}
            >
              {state.interests.includes(current.topic) ? <Check size={17} /> : <Plus size={17} />}
              {state.interests.includes(current.topic) ? "Topic selected" : "More on this topic"}
            </button>
          </aside>
          <div className="reader-stage">
            {!state.tutorialSeen && (
              <div className="swipe-tutorial" role="note" aria-label="Swipe tutorial">
                <MoveHorizontal size={22} />
                <p>
                  <strong>Left: not me. Right: resonates.</strong>
                  <br />
                  Buttons and arrow keys work too.
                </p>
                <IconButton label="Dismiss tutorial" onClick={() => update({ tutorialSeen: true })}>
                  <X size={17} />
                </IconButton>
              </div>
            )}
            <section
              ref={cardRegion}
              tabIndex={0}
              aria-label="Insight card. Left arrow: not me. Right arrow: resonates. S: skip. B: bookmark. U: undo."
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
                  const x = e.clientX - start.x;
                  const y = e.clientY - start.y;
                  if (Math.abs(x) > 65 && Math.abs(x) > Math.abs(y) * 1.3)
                    respond(x > 0 ? "yes" : "no");
                }
              }}
              onPointerCancel={() => {
                pointer.current = null;
                setDrag(0);
              }}
            >
              <div className="card-actions">
                <IconButton label="Open deep dive" onClick={() => setDialog("deep")}>
                  <Info size={19} />
                </IconButton>
                <IconButton label="Share card" onClick={() => share(current)}>
                  <Share2 size={18} />
                </IconButton>
                <IconButton
                  label={state.bookmarks.includes(current.id) ? "Remove bookmark" : "Bookmark card"}
                  aria-pressed={state.bookmarks.includes(current.id)}
                  onClick={() => bookmark(current)}
                >
                  <Bookmark
                    size={20}
                    fill={state.bookmarks.includes(current.id) ? "currentColor" : "none"}
                  />
                </IconButton>
              </div>
              <TopicArt topic={current.topic} />
              <h2 key={current.id}>{current.title}</h2>
              <p>{current.body}</p>
            </section>
            <div className="response-buttons">
              <button className="response-button" onClick={() => respond("no")}>
                <X size={22} />
                <span>Not me</span>
              </button>
              <button className="response-button resonate" onClick={() => respond("yes")}>
                <Heart size={22} />
                <span>Resonates</span>
              </button>
            </div>
            <div className="reader-secondary">
              <IconButton label="Undo last response" disabled={history.length === 0} onClick={undo}>
                <RotateCcw size={17} />
              </IconButton>
              <IconButton label="Skip card" onClick={() => respond("skip")}>
                <SkipForward size={18} />
              </IconButton>
              {!isExtra && (
                <IconButton label="Skip chapter" onClick={skipChapter}>
                  <SkipForward size={18} />
                  <SkipForward size={18} />
                </IconButton>
              )}
            </div>
          </div>
        </section>
      )}

      {state.phase === "chapterDone" && (
        <section className="milestone">
          <TopicArt topic={Math.floor(state.index / 5)} />
          <h1 ref={heading} tabIndex={-1}>
            {chapters[Math.floor(state.index / 5)]?.name} complete.
          </h1>
          <p>
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "yes",
              ).length
            }{" "}
            resonated ·{" "}
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "no",
              ).length
            }{" "}
            not me ·{" "}
            {
              cards.filter(
                (c) => c.topic === Math.floor(state.index / 5) && state.feedback[c.id] === "skip",
              ).length
            }{" "}
            skipped
          </p>
          <button className="button primary large" onClick={nextChapter}>
            {state.index === 39 ? "Finish" : "Next chapter"}
            <ArrowRight size={18} />
          </button>
          <div className="milestone-actions">
            <IconButton
              label="Revisit chapter"
              onClick={() => update({ index: Math.floor(state.index / 5) * 5, phase: "cards" })}
            >
              <RotateCcw size={18} />
            </IconButton>
            <IconButton label="Undo last response" disabled={!history.length} onClick={undo}>
              <ArrowLeft size={18} />
            </IconButton>
            <IconButton label="Chapters" onClick={() => setDialog("menu")}>
              <List size={18} />
            </IconButton>
          </div>
        </section>
      )}

      {state.phase === "chaptersDone" && (
        <section className="milestone wide-milestone">
          <h1 ref={heading} tabIndex={-1}>
            Choose your interests.
          </h1>
          <p>Your choices rank 10 reflections and gentle challenges.</p>
          <div className="topic-choices">
            {chapters.map((c, i) => (
              <button
                className={`topic-choice ${state.interests.includes(i) ? "selected" : ""}`}
                key={c.name}
                aria-pressed={state.interests.includes(i)}
                onClick={() => interest(i)}
              >
                {c.name}
                <span>{state.interests.includes(i) ? <Check size={17} /> : <Plus size={17} />}</span>
              </button>
            ))}
          </div>
          <button className="button primary large" onClick={startExtras}>
            Explore extras <ArrowRight size={18} />
          </button>
          <div className="milestone-actions">
            <IconButton label="Skip to portrait" onClick={() => update({ phase: "portrait" })}>
              <UserRound size={18} />
            </IconButton>
            <IconButton label="Revisit chapters" onClick={() => setDialog("menu")}>
              <List size={18} />
            </IconButton>
          </div>
        </section>
      )}

      {state.phase === "portrait" && (
        <section className="portrait-section">
          <div className="portrait-heading">
            <h1 ref={heading} tabIndex={-1}>
              {state.name ? `${state.name}, reflected.` : "Your reflection."}
            </h1>
            <p>Based on your feedback · not a validated assessment</p>
          </div>
          <div className="portrait-layout">
            <div className="portrait-art tone-sage">
              <SelfArt />
              <span>{answered} responses</span>
            </div>
            <div className="portrait-content">
              <p className="portrait-summary">
                {answered
                  ? `${resonated} resonated · ${notMe} not me`
                  : "No ratings yet. Skips and birth details reveal nothing about you."}
              </p>
              {topTopics
                .filter((t) => t.yes > 0 || t.no > 0 || state.interests.includes(t.topic))
                .slice(0, 3)
                .map((t) => (
                  <div className="portrait-topic" key={t.topic}>
                    <h3>{chapters[t.topic]?.name}</h3>
                    <p>
                      {t.yes} resonated · {t.no} not me
                      {state.interests.includes(t.topic) ? " · more requested" : ""}
                    </p>
                  </div>
                ))}
              <h3>Try this</h3>
              <p>Which idea will you test in real life?</p>
              <div className="portrait-actions">
                <button className="button primary" onClick={() => openCollection("saved")}>
                  <Bookmark size={17} /> Saved ({state.bookmarks.length})
                </button>
                <button className="button secondary" onClick={() => openCollection("full")}>
                  Full reading <ArrowRight size={17} />
                </button>
              </div>
              <div className="milestone-actions">
                <IconButton
                  label="Open printable reading"
                  onClick={() => {
                    openCollection("full");
                    setNotice("Use Print to save as PDF.");
                  }}
                >
                  <Printer size={18} />
                </IconButton>
                <IconButton label="Revisit chapters" onClick={() => setDialog("menu")}>
                  <List size={18} />
                </IconButton>
                <IconButton
                  label="Revisit extra cards"
                  onClick={() =>
                    update({
                      phase: state.extraIds.length ? "extras" : "chaptersDone",
                      extraIndex: 0,
                    })
                  }
                >
                  <Sparkles size={18} />
                </IconButton>
              </div>
            </div>
          </div>
          <div className="data-settings">
            <h3>Privacy</h3>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={state.consent}
                onChange={(e) => update({ consent: e.target.checked })}
              />
              Save on this device
            </label>
            <p>{state.consent ? "Saved here until cleared." : "Session only."}</p>
            <IconButton label="Restart and clear local data" onClick={() => setDialog("clear")}>
              <RotateCcw size={17} />
            </IconButton>
          </div>
        </section>
      )}

      {(state.phase === "saved" || state.phase === "full") && (
        <section className="collection-section">
          <div className="collection-heading">
            <h1 ref={heading} tabIndex={-1}>
              {state.phase === "saved" ? "Saved" : "Full reading"}
            </h1>
            <div className="collection-actions">
              <IconButton label="Back" onClick={() => update({ phase: returnPhase })}>
                <ArrowLeft size={19} />
              </IconButton>
              <IconButton label="Print or save as PDF" onClick={() => window.print()}>
                <Printer size={19} />
              </IconButton>
            </div>
          </div>
          {state.phase === "saved" && !state.bookmarks.length && (
            <div className="empty-state">
              <Bookmark size={30} />
              <h2>No saved cards.</h2>
              <p>Use the bookmark icon to keep one.</p>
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
                <span className="eyebrow">{chapters[c.topic]?.name}</span>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
                <details className="collection-deep-dive">
                  <summary>Deep dive</summary>
                  <p>{c.practice}</p>
                </details>
                <p className="print-practice">{c.practice}</p>
                {state.feedback[c.id] && (
                  <div className="collection-feedback">
                    {state.feedback[c.id] === "yes"
                      ? "Resonates"
                      : state.feedback[c.id] === "no"
                        ? "Not me"
                        : "Skipped"}
                  </div>
                )}
                <div className="collection-card-actions">
                  <IconButton
                    label={state.bookmarks.includes(c.id) ? "Remove bookmark" : "Bookmark card"}
                    aria-pressed={state.bookmarks.includes(c.id)}
                    onClick={() => bookmark(c)}
                  >
                    <Bookmark
                      size={17}
                      fill={state.bookmarks.includes(c.id) ? "currentColor" : "none"}
                    />
                  </IconButton>
                  <IconButton label="Share card" onClick={() => share(c)}>
                    <Share2 size={17} />
                  </IconButton>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <Modal
        open={dialog === "menu"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="Chapters"
      >
        <div className="chapter-menu">
          {chapters.map((c, i) => (
            <button
              key={c.name}
              onClick={() => {
                update({ phase: "cards", index: i * 5 });
                setDialog(null);
              }}
            >
              <strong>{c.name}</strong>
            </button>
          ))}
        </div>
        <div className="menu-bottom">
          <IconButton
            label="Go to extra cards"
            onClick={() => {
              update({ phase: "chaptersDone" });
              setDialog(null);
            }}
          >
            <Sparkles size={19} />
          </IconButton>
          <IconButton
            label="Go to portrait"
            onClick={() => {
              update({ phase: "portrait" });
              setDialog(null);
            }}
          >
            <UserRound size={19} />
          </IconButton>
        </div>
      </Modal>

      <Modal
        open={dialog === "deep"}
        onOpenChange={(open) => !open && setDialog(null)}
        title={current?.title ?? "Deep dive"}
      >
        {current && (
          <div className="deep-dive">
            <h3>Try this</h3>
            <p>{current.practice}</p>
            <h3>{chapter.concept}</h3>
            <p>{chapter.explanation}</p>
            <p>
              {isExtra
                ? "Chosen from your topic interests and earlier responses."
                : "One of 40 fixed illustrative prompts."}
            </p>
          </div>
        )}
      </Modal>

      <Modal
        open={dialog === "clear"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="Clear everything?"
      >
        <p>Deletes birth details, responses, saved cards and progress from this browser.</p>
        <div className="dialog-actions">
          <button className="button secondary" onClick={() => setDialog(null)}>
            Cancel
          </button>
          <button className="button primary" onClick={clear}>
            Clear all
          </button>
        </div>
      </Modal>

      <Modal
        open={dialog === "share"}
        onOpenChange={(open) => !open && setDialog(null)}
        title="Share card"
      >
        <p>No birth details or responses included.</p>
        <label htmlFor="share-copy">Card text</label>
        <textarea
          id="share-copy"
          readOnly
          value={sharedCard ? shareText(sharedCard) : ""}
          rows={7}
          onFocus={(e) => e.currentTarget.select()}
        />
      </Modal>
    </main>
  );
}
