import { z } from "zod";

export const chapters = [
  {
    name: "The real you",
    short: "Identity",
    concept: "Lagna",
    explanation:
      "Lagna, or the ascendant, is traditionally a lens for how someone meets the world. A real reading requires a calculated chart. Here, identity is simply a prompt for reflection.",
    color: "sage",
  },
  {
    name: "Inside your head",
    short: "Inner world",
    concept: "Chandra",
    explanation:
      "Chandra, the Moon, is traditionally associated with the mind and emotional experience. We are not assigning a Moon sign or position; these are general questions about your inner life.",
    color: "lilac",
  },
  {
    name: "The way you love",
    short: "Relationships",
    concept: "Shukra",
    explanation:
      "Shukra, Venus, is traditionally linked with affection, values and connection. These prompts borrow that theme, not a claim about your Venus placement or compatibility.",
    color: "clay",
  },
  {
    name: "Work, money & ambition",
    short: "Purpose",
    concept: "Artha",
    explanation:
      "Artha is a traditional aim of life concerned with resources and worldly wellbeing. This is a reflection on priorities, not a prediction of wealth or career outcomes.",
    color: "sand",
  },
  {
    name: "Your hidden superpowers",
    short: "Strengths",
    concept: "Graha",
    explanation:
      "Grahas are the planetary principles used in Jyotisha. Their symbolic qualities can invite reflection on strengths. No planetary strength or personal placement is calculated here.",
    color: "sage",
  },
  {
    name: "Your blind spots",
    short: "Growth",
    concept: "Shani",
    explanation:
      "Shani, Saturn, is traditionally associated with time, responsibility and limits. We use these themes compassionately, without attributing a difficulty to a planet or predicting hardship.",
    color: "clay",
  },
  {
    name: "What’s ahead",
    short: "Possibilities",
    concept: "Dasha",
    explanation:
      "Dashas are traditional timing systems based on a calculated birth chart. No dasha is calculated here. The next 12 months and longer-term themes are open-ended planning prompts, not forecasts.",
    color: "lilac",
  },
  {
    name: "The bigger picture",
    short: "Meaning",
    concept: "Dharma",
    explanation:
      "Dharma can refer to purpose, responsibility and living in alignment with values. Traditions interpret it differently. These prompts invite your own meaning, not a predetermined destiny.",
    color: "sand",
  },
] as const;

export type Insight = {
  id: string;
  topic: number;
  title: string;
  body: string;
  practice: string;
  kind: "reflection" | "challenge";
};
const content: [string, string, string][] = [
  [
    "You don’t have to be one thing.",
    "Stability and renewal can coexist in you. Contradiction is not a flaw; it can be a source of flexibility and self-understanding.",
    "Name two sides of yourself you can make room for.",
  ],
  [
    "Your pace can be your own.",
    "You do not need to borrow another person’s timeline. A quieter, slower choice can still be deliberate, ambitious and entirely your own.",
    "Where are you following a timeline you didn’t choose?",
  ],
  [
    "Being understood starts with being honest.",
    "People cannot always see what matters to you. Naming a preference may feel vulnerable, but it gives understanding somewhere to begin.",
    "Try stating one preference without apologising.",
  ],
  [
    "You’re allowed to outgrow a label.",
    "A role that once protected you may now feel too small. You can respect its history without carrying it forever.",
    "Which description of you no longer fits?",
  ],
  [
    "Independence needn’t mean doing it alone.",
    "Self-reliance can make refusing help feel automatic. Asking for support does not make your choices any less your own.",
    "Ask for one small, specific kind of help.",
  ],
  [
    "Your mind needs room, not more noise.",
    "Some thoughts become clearer when they stop competing. A little unstructured quiet may help more than searching for another answer.",
    "Spend five minutes without filling the silence.",
  ],
  [
    "A thought isn’t an instruction.",
    "An anxious possibility can feel urgent without being true. Notice the thought before deciding whether it deserves your attention or action.",
    "Separate what you know from what you imagine.",
  ],
  [
    "Feelings don’t need a perfect explanation.",
    "You do not need to analyse every feeling before allowing it. Naming the emotion simply can be enough for now.",
    "Complete: right now, I feel…",
  ],
  [
    "Not every decision needs another opinion.",
    "Research can help, but it can also postpone a reversible choice. Clarity sometimes comes from trying rather than more thinking.",
    "Choose one low-stakes experiment.",
  ],
  [
    "Rest is not something to win.",
    "If stopping feels uncomfortable, ask what you believe must be proved first. Your worth does not depend on uninterrupted output.",
    "What would a gentler stopping point look like?",
  ],
  [
    "Being close doesn’t mean being identical.",
    "Connection can hold different needs and rhythms. Caring deeply does not require agreeing on every detail of how to live.",
    "Ask someone how they prefer to feel supported.",
  ],
  [
    "Say the small thing before it grows.",
    "Unspoken expectations can harden into resentment. A kind, direct conversation gives another person the chance to understand what you need.",
    "Name one need without blaming.",
  ],
  [
    "Consistency can be a form of affection.",
    "Love is not always a dramatic gesture. Sometimes it is an ordinary promise kept quietly, again and again.",
    "Notice one quiet act of care.",
  ],
  [
    "A boundary can protect connection.",
    "Agreeing when you mean no may preserve peace briefly while making closeness harder later. A warm boundary can be caring.",
    "Practise a warm, clear no.",
  ],
  [
    "You can stay curious about someone.",
    "Familiarity can make us assume we already know someone. People change, including the people closest to us.",
    "Ask a question you haven’t asked in a while.",
  ],
  [
    "Success needs your definition.",
    "An impressive life can still fit you poorly. Consider how you want an ordinary Tuesday to feel, not only milestones.",
    "Write three qualities of a good working day.",
  ],
  [
    "Your energy is a resource, too.",
    "A plan that budgets money but ignores attention may be difficult to sustain. Capacity belongs beside ambition.",
    "Review one commitment against your actual capacity.",
  ],
  [
    "Security and possibility can share a plan.",
    "You need not choose between reckless change and standing still. A small buffer or experiment can create options.",
    "Identify a low-risk next step; seek qualified advice for financial decisions.",
  ],
  [
    "Being useful isn’t the same as being fulfilled.",
    "Being valued for a skill does not oblige you to use it indefinitely. Competence alone need not determine your direction.",
    "Which skill do you want to use more, not just can use?",
  ],
  [
    "Ambition benefits from an enough point.",
    "Moving the finish line can make every achievement feel temporary. Decide what enough means before the next milestone arrives.",
    "Define one achievable stopping point.",
  ],
  [
    "You may notice what others miss.",
    "Noticing small changes can be a quiet strength. Share what you observe without assuming you already know its meaning.",
    "Offer an observation, then ask a question.",
  ],
  [
    "Making space is an active skill.",
    "Listening without immediately fixing can help someone find their own words. Presence does not always need a solution.",
    "Ask: do you want ideas, or someone to listen?",
  ],
  [
    "Your adaptability deserves a direction.",
    "Flexibility helps you move through change, but always adjusting to others can make your own preferences disappear.",
    "Choose one thing you won’t automatically adapt.",
  ],
  [
    "You can connect unlikely dots.",
    "An interest outside your usual work may offer a useful perspective. Curiosity can matter before it becomes productive.",
    "Explore one interest without a performance goal.",
  ],
  [
    "Courage can look very ordinary.",
    "Returning to a difficult conversation or trying again gently can be brave. Courage does not need to feel fearless.",
    "Recognise one small thing you did despite uncertainty.",
  ],
  [
    "High standards can hide hesitation.",
    "Endless refinement may protect you from being seen trying. An imperfect first step can teach more than a private ideal.",
    "Share a small version before it feels finished.",
  ],
  [
    "Keeping peace can cost your voice.",
    "Avoiding every disagreement can leave your needs unheard. A respectful difference does not automatically break a relationship.",
    "State one different view with kindness.",
  ],
  [
    "You don’t have to earn belonging.",
    "Being constantly helpful may be a way of staying needed. Consider receiving care without offering something first.",
    "Let a kind gesture stand without repayment.",
  ],
  [
    "Responsibility has a boundary.",
    "You can care about an outcome without controlling every part. Taking on everyone’s feelings can become an impossible job.",
    "Sort what is yours to do from what isn’t.",
  ],
  [
    "Familiar doesn’t always mean right.",
    "A repeated pattern may feel safe because it is familiar. Begin with curiosity rather than self-blame.",
    "What does a recurring pattern protect you from?",
  ],
  [
    "Next 12 months: make room to experiment.",
    "Use the coming year to test one small change rather than expect a defining event. Nothing here predicts what happens.",
    "Choose a one-month experiment and a review date.",
  ],
  [
    "Next 12 months: strengthen your foundations.",
    "A steadier routine or clearer boundary may make future choices easier. Treat this as a possibility, not a promised outcome.",
    "Which practical foundation would support you?",
  ],
  [
    "Next 12 months: revisit your priorities.",
    "Circumstances change, and plans can change with them. A quarterly check-in can reveal what matters now.",
    "Set a personal review date, without notifications from Self.",
  ],
  [
    "Longer term: a life with more room.",
    "Over several years, depth may matter as much as expansion. Consider what you want to cultivate, not only acquire.",
    "What would you like to deepen over time?",
  ],
  [
    "Longer term: leave the story open.",
    "No fixed outcome waits in these cards. Your choices, relationships and circumstances all shape what comes next.",
    "Write a possibility, not a prediction.",
  ],
  [
    "Meaning can live in the everyday.",
    "Purpose need not arrive as one grand calling. It can grow through ordinary acts of care, craft and attention.",
    "What small act felt worthwhile this week?",
  ],
  [
    "Your values need a place in your calendar.",
    "What matters can disappear inside a busy week. One small commitment can connect your intentions with lived experience.",
    "Give one value a practical place in your week.",
  ],
  [
    "You are part of something, not responsible for everything.",
    "Contribution can coexist with limits. Sustainable care leaves room for your needs alongside those of your community.",
    "Find one manageable way to contribute.",
  ],
  [
    "An unanswered question can remain open.",
    "Not every uncertainty needs a belief to resolve it. You can live thoughtfully while remaining open to changing your mind.",
    "Which question are you willing to hold gently?",
  ],
  [
    "Your story belongs to you.",
    "Traditions can offer language without defining your life. Keep what helps you reflect and leave what does not.",
    "Choose one insight to keep in your own words.",
  ],
];
export const cards: Insight[] = content.map(([title, body, practice], i) => ({
  id: `chapter-${i}`,
  topic: Math.floor(i / 5),
  title,
  body,
  practice,
  kind: i % 5 === 4 || i % 5 === 3 ? "challenge" : "reflection",
}));
const extraContent: [number, string, string, string, "reflection" | "challenge"][] = [
  [
    0,
    "Make a choice without an audience.",
    "Preferences can be easier to hear when nobody is watching. Notice what you choose without approval or explanation in mind.",
    "What would you pick if you didn’t have to explain?",
    "reflection",
  ],
  [
    0,
    "Certainty can become a costume.",
    "Feeling obliged to look certain can make changing your mind difficult. You can be credible and still be learning.",
    "Say: I’m reconsidering that.",
    "challenge",
  ],
  [
    1,
    "Give a thought somewhere to land.",
    "Writing down a recurring thought can make its shape easier to see. You need not solve everything you write.",
    "Write the thought, then one question about it.",
    "reflection",
  ],
  [
    1,
    "Analysis can keep you at a distance.",
    "Explaining an experience differs from experiencing it. Sometimes the next useful step is noticing rather than interpreting.",
    "Describe a feeling without explaining its cause.",
    "challenge",
  ],
  [
    2,
    "Ask for the kind of care you need.",
    "People may offer the care they understand, not the care you need. A specific request is kinder than a silent test.",
    "Tell someone one thing that helps you feel cared for.",
    "reflection",
  ],
  [
    2,
    "Intensity isn’t the only sign of connection.",
    "A relationship can feel calm and still matter. Notice whether uncertainty has become your measure of emotional depth.",
    "What does steady connection feel like to you?",
    "challenge",
  ],
  [
    3,
    "Let an experiment answer a career question.",
    "A conversation or small project can teach you more than an imagined future. Explore without making a permanent commitment.",
    "Design a reversible work experiment.",
    "reflection",
  ],
  [
    3,
    "Busy can become a hiding place.",
    "An overflowing schedule can obscure whether your work still fits. Space may reveal an uncomfortable but useful question.",
    "Which task would you stop if recognition weren’t involved?",
    "challenge",
  ],
  [
    4,
    "Name a strength in action.",
    "A specific moment reveals more than a flattering label. Look for evidence of a strength in something you actually did.",
    "Recall one action you felt quietly proud of.",
    "reflection",
  ],
  [
    4,
    "A strength can be overused.",
    "A skill that helps in one situation may crowd out another need. Even generosity and adaptability benefit from limits.",
    "Where might a strength need a boundary?",
    "challenge",
  ],
  [
    5,
    "Repair doesn’t require self-punishment.",
    "Acknowledging a mistake and making repair can coexist with self-compassion. Shame is not a useful repair plan.",
    "Choose one concrete repair you can make.",
    "reflection",
  ],
  [
    5,
    "Good intentions don’t erase impact.",
    "When something lands differently than intended, listening may matter more than explaining. Choose curiosity over blame.",
    "Ask what the other person experienced.",
    "challenge",
  ],
  [
    6,
    "Next 12 months: choose a review point.",
    "A plan can remain provisional. A review date welcomes new information without treating change as failure.",
    "Pick a date to review one choice.",
    "reflection",
  ],
  [
    6,
    "Longer term: don’t postpone all of living.",
    "Preparing for a better future can crowd out the present. No guaranteed outcome requires you to postpone all living.",
    "What small part of that future can exist now?",
    "challenge",
  ],
  [
    7,
    "Choose a practice, not a perfect philosophy.",
    "One small act aligned with your values can matter more than finding the perfect explanation for your life.",
    "Turn one value into a repeatable action.",
    "reflection",
  ],
  [
    7,
    "Purpose can’t excuse every sacrifice.",
    "Meaningful commitments still need boundaries. Caring for something bigger does not require abandoning yourself in the process.",
    "Where does your contribution need a limit?",
    "challenge",
  ],
];
export const extraCards: Insight[] = extraContent.map(
  ([topic, title, body, practice, kind], i) => ({
    id: `extra-${i}`,
    topic,
    title,
    body,
    practice,
    kind,
  }),
);
export const allCards = [...cards, ...extraCards];
const feedbackSchema = z.enum(["yes", "no", "skip"]);
export type Feedback = z.infer<typeof feedbackSchema>;
export const journeySchema = z
  .object({
    version: z.literal(1),
    phase: z.enum([
      "form",
      "chart",
      "cards",
      "chapterDone",
      "chaptersDone",
      "extras",
      "portrait",
      "saved",
      "full",
    ]),
    name: z.string().max(60),
    dob: z.string(),
    time: z.string(),
    unknown: z.boolean(),
    place: z.string().max(120),
    consent: z.boolean(),
    tutorialSeen: z.boolean().default(false),
    index: z.number().int().min(0).max(39),
    extraIndex: z.number().int().min(0).max(10),
    feedback: z.record(
      z.string().refine((id) => allCards.some((c) => c.id === id)),
      feedbackSchema,
    ),
    interests: z.array(z.number().int().min(0).max(7)),
    bookmarks: z.array(z.string().refine((id) => allCards.some((c) => c.id === id))),
    extraIds: z.array(z.string().refine((id) => extraCards.some((c) => c.id === id))).max(10),
  })
  .refine(
    (s) =>
      s.phase !== "extras" ||
      (s.extraIds.length === 10 &&
        new Set(s.extraIds).size === 10 &&
        s.extraIndex < s.extraIds.length),
    { message: "Extra-card progress must point to a valid ranked card." },
  );
export type Journey = z.infer<typeof journeySchema>;
export const initialJourney: Journey = {
  version: 1,
  phase: "form",
  name: "",
  dob: "",
  time: "",
  unknown: false,
  place: "",
  consent: false,
  tutorialSeen: false,
  index: 0,
  extraIndex: 0,
  feedback: {},
  interests: [],
  bookmarks: [],
  extraIds: [],
};
export const STORAGE_KEY = "self-illustrative-journey-v1";
export function rankExtras(feedback: Record<string, Feedback>, interests: number[]): Insight[] {
  const score = (topic: number) =>
    (interests.includes(topic) ? 100 : 0) +
    cards
      .filter((c) => c.topic === topic)
      .reduce((s, c) => s + (feedback[c.id] === "yes" ? 3 : feedback[c.id] === "no" ? -2 : 0), 0);
  const sorted = [...extraCards].sort(
    (a, b) => score(b.topic) - score(a.topic) || a.topic - b.topic || a.id.localeCompare(b.id),
  );
  return sorted.slice(0, 10);
}
export function validateBirth(
  d: Pick<Journey, "dob" | "time" | "unknown" | "place">,
  today = new Date(),
): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.dob)) return "Please enter your date of birth.";
  const date = new Date(`${d.dob}T00:00:00`);
  if (
    !Number.isFinite(date.getTime()) ||
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}` !==
      d.dob ||
    date > today ||
    date.getFullYear() < 1900
  )
    return "Enter a valid birth date between 1900 and today.";
  if (!d.unknown && !/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time))
    return "Enter your birth time, or choose ‘I don’t know my time’.";
  if (d.place.trim().length < 2) return "Please enter your birthplace (city and country).";
  return "";
}
export function shareText(card: Insight): string {
  return `Self. — Illustrative demo\n\n${card.title}\n${card.body}\n\nA reflection, not a calculated birth reading or validated assessment.`;
}
