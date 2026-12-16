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
    "The version of you that seeks stability can coexist with the one that wants to begin again. Complexity isn’t a flaw to resolve.",
    "Name two sides of yourself you can make room for.",
  ],
  [
    "Your pace can be your own.",
    "You may feel clearer when you stop borrowing other people’s timelines. A quieter choice can still be an intentional one.",
    "Where are you following a timeline you didn’t choose?",
  ],
  [
    "Being understood starts with being honest.",
    "People cannot always see what matters to you. Letting them know may feel more vulnerable than waiting to be noticed.",
    "Try stating one preference without apologising.",
  ],
  [
    "You’re allowed to outgrow a label.",
    "A role that once protected you might now feel too small. You can appreciate its history without carrying it forever.",
    "Which description of you no longer fits?",
  ],
  [
    "Independence needn’t mean doing it alone.",
    "Self-reliance can become a habit of refusing help. Asking for support does not make a choice less yours.",
    "Ask for one small, specific kind of help.",
  ],
  [
    "Your mind needs room, not more noise.",
    "Some thoughts become clearer when they aren’t asked to compete. A little unstructured quiet may be more useful than another answer.",
    "Spend five minutes without filling the silence.",
  ],
  [
    "A thought isn’t an instruction.",
    "An anxious possibility can feel urgent without being a fact. You can notice it before deciding what deserves action.",
    "Separate what you know from what you imagine.",
  ],
  [
    "Feelings don’t need a perfect explanation.",
    "You may be quick to analyse an emotion before allowing yourself to experience it. Naming it simply can be enough for now.",
    "Complete: right now, I feel…",
  ],
  [
    "Not every decision needs another opinion.",
    "Research can help, but it can also delay a small, reversible choice. Clarity sometimes comes after trying, not before.",
    "Choose one low-stakes experiment.",
  ],
  [
    "Rest is not something to win.",
    "If stopping feels uncomfortable, consider what you believe you must prove first. Your worth is not measured by an uninterrupted output.",
    "What would a gentler stopping point look like?",
  ],
  [
    "Being close doesn’t mean being identical.",
    "Connection can hold different needs and rhythms. You can care deeply without agreeing on every way to live.",
    "Ask someone how they prefer to feel supported.",
  ],
  [
    "Say the small thing before it grows.",
    "Unspoken expectations can become resentment. A kind, direct conversation offers another person a chance to understand.",
    "Name one need without blaming.",
  ],
  [
    "Consistency can be a form of affection.",
    "Love isn’t always a dramatic gesture. Sometimes it is an ordinary promise kept, again and again.",
    "Notice one quiet act of care.",
  ],
  [
    "A boundary can protect connection.",
    "Saying yes when you mean no may keep the peace briefly, but make closeness harder later. Honesty can be caring.",
    "Practise a warm, clear no.",
  ],
  [
    "You can stay curious about someone.",
    "Familiarity can make us assume we already know the answer. People change, including the people nearest to us.",
    "Ask a question you haven’t asked in a while.",
  ],
  [
    "Success needs your definition.",
    "An impressive life from the outside can still be poorly fitted to you. Consider what you want your ordinary Tuesday to feel like.",
    "Write three qualities of a good working day.",
  ],
  [
    "Your energy is a resource, too.",
    "A plan that budgets money but ignores attention may be hard to sustain. Capacity deserves a place beside ambition.",
    "Review one commitment against your actual capacity.",
  ],
  [
    "Security and possibility can share a plan.",
    "You don’t have to choose between reckless change and standing still. A small financial buffer or experiment can create options.",
    "Identify a low-risk next step; seek qualified advice for financial decisions.",
  ],
  [
    "Being useful isn’t the same as being fulfilled.",
    "You may be valued for something you don’t want to do indefinitely. Competence alone needn’t decide your direction.",
    "Which skill do you want to use more, not just can use?",
  ],
  [
    "Ambition benefits from an enough point.",
    "Moving the finish line can make every achievement feel temporary. Decide what enough means before the next milestone arrives.",
    "Define one achievable stopping point.",
  ],
  [
    "You may notice what others miss.",
    "Attention to small changes can be a quiet strength. It becomes more useful when you share observations without assuming you know their meaning.",
    "Offer an observation, then ask a question.",
  ],
  [
    "Making space is an active skill.",
    "Listening without immediately fixing can help someone find their own words. Presence does not always need a solution.",
    "Ask: do you want ideas, or someone to listen?",
  ],
  [
    "Your adaptability deserves a direction.",
    "Being flexible can help you move through change. But if you always adjust to others, your own preferences can disappear.",
    "Choose one thing you won’t automatically adapt.",
  ],
  [
    "You can connect unlikely dots.",
    "An interest outside your usual work may bring a useful perspective. Curiosity can have value before it becomes productive.",
    "Explore one interest without a performance goal.",
  ],
  [
    "Courage can look very ordinary.",
    "Returning to a difficult conversation or trying again gently may be its own kind of bravery. It needn’t feel fearless.",
    "Recognise one small thing you did despite uncertainty.",
  ],
  [
    "High standards can hide hesitation.",
    "Refining something forever may protect you from being seen trying. An imperfect first step can teach more than a private ideal.",
    "Share a small version before it feels finished.",
  ],
  [
    "Keeping peace can cost your voice.",
    "Avoiding every disagreement may leave your needs unheard. A respectful difference is not automatically a broken relationship.",
    "State one different view with kindness.",
  ],
  [
    "You don’t have to earn belonging.",
    "Being constantly helpful may be a way of staying needed. Consider whether you can receive care without offering something first.",
    "Let a kind gesture stand without repayment.",
  ],
  [
    "Responsibility has a boundary.",
    "You can care about an outcome without controlling every part of it. Taking on everyone’s feelings can become an impossible job.",
    "Sort what is yours to do from what isn’t.",
  ],
  [
    "Familiar doesn’t always mean right.",
    "A repeated pattern can feel safe simply because you recognise it. Curiosity, not self-blame, is a useful place to begin.",
    "What does a recurring pattern protect you from?",
  ],
  [
    "Next 12 months: make room to experiment.",
    "Rather than expecting one defining event, you could use the coming year to test a small change. Nothing here predicts what will happen.",
    "Choose a one-month experiment and a review date.",
  ],
  [
    "Next 12 months: strengthen your foundations.",
    "A steadier routine or clearer boundary may make future choices easier. Treat this as a possibility to explore, not a promised outcome.",
    "Which practical foundation would support you?",
  ],
  [
    "Next 12 months: revisit your priorities.",
    "Your circumstances may change, and your plans can change with them. A quarterly check-in could help you notice what matters now.",
    "Set a personal review date, without notifications from Self.",
  ],
  [
    "Longer term: a life with more room.",
    "Over several years, depth may matter as much as expansion. You can consider what you want to cultivate, not just acquire.",
    "What would you like to deepen over time?",
  ],
  [
    "Longer term: leave the story open.",
    "There is no fixed outcome waiting in these cards. Your choices, relationships and circumstances all shape what comes next.",
    "Write a possibility, not a prediction.",
  ],
  [
    "Meaning can live in the everyday.",
    "A sense of purpose needn’t arrive as one grand calling. It can grow through ordinary acts of care, craft and attention.",
    "What small act felt worthwhile this week?",
  ],
  [
    "Your values need a place in your calendar.",
    "What you believe matters can be hard to see in a busy week. A small commitment may connect intention with lived experience.",
    "Give one value a practical place in your week.",
  ],
  [
    "You are part of something, not responsible for everything.",
    "Contribution can coexist with limits. Sustainable care leaves room for your own needs as well as those of a community.",
    "Find one manageable way to contribute.",
  ],
  [
    "An unanswered question can remain open.",
    "Not every uncertainty needs a belief that resolves it. You can live thoughtfully while still changing your mind.",
    "Which question are you willing to hold gently?",
  ],
  [
    "Your story belongs to you.",
    "Traditions can offer a vocabulary, but they do not have to define your life. Keep what helps you reflect and leave what doesn’t.",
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
    "Your preferences can be easier to hear when nobody is watching. Try noticing what you choose without approval in mind.",
    "What would you pick if you didn’t have to explain?",
    "reflection",
  ],
  [
    0,
    "Certainty can become a costume.",
    "Feeling obliged to look sure may make it hard to change your mind. You can be credible and still be learning.",
    "Say: I’m reconsidering that.",
    "challenge",
  ],
  [
    1,
    "Give a thought somewhere to land.",
    "Putting a recurring thought on paper can make its shape easier to see. You don’t need to solve everything you write.",
    "Write the thought, then one question about it.",
    "reflection",
  ],
  [
    1,
    "Analysis can keep you at a distance.",
    "Explaining your experience is different from experiencing it. Sometimes the next useful step is noticing, rather than interpreting.",
    "Describe a feeling without explaining its cause.",
    "challenge",
  ],
  [
    2,
    "Ask for the kind of care you need.",
    "People may offer what helps them, not what helps you. A specific request can be kinder than a silent test.",
    "Tell someone one thing that helps you feel cared for.",
    "reflection",
  ],
  [
    2,
    "Intensity isn’t the only sign of connection.",
    "A relationship can feel calm and still matter. Notice whether you equate uncertainty with depth.",
    "What does steady connection feel like to you?",
    "challenge",
  ],
  [
    3,
    "Let an experiment answer a career question.",
    "A conversation or small project can tell you more than an imagined future. Explore without making a permanent commitment.",
    "Design a reversible work experiment.",
    "reflection",
  ],
  [
    3,
    "Busy can become a hiding place.",
    "An overflowing schedule may keep you from asking whether your work still fits. Space can reveal an uncomfortable but useful question.",
    "Which task would you stop if recognition weren’t involved?",
    "challenge",
  ],
  [
    4,
    "Name a strength in action.",
    "You can learn about a strength from a specific moment, not just a flattering label. Look for evidence in something you actually did.",
    "Recall one action you felt quietly proud of.",
    "reflection",
  ],
  [
    4,
    "A strength can be overused.",
    "The skill that helps you in one situation may crowd out another need. Even adaptability or generosity benefits from limits.",
    "Where might a strength need a boundary?",
    "challenge",
  ],
  [
    5,
    "Repair doesn’t require self-punishment.",
    "You can acknowledge a mistake, take a useful action and still treat yourself with care. Shame is not a repair plan.",
    "Choose one concrete repair you can make.",
    "reflection",
  ],
  [
    5,
    "Good intentions don’t erase impact.",
    "When something lands differently than you hoped, listening may matter more than explaining. This is an invitation to curiosity, not blame.",
    "Ask what the other person experienced.",
    "challenge",
  ],
  [
    6,
    "Next 12 months: choose a review point.",
    "A plan can be provisional. Giving it a review date makes room for new information without treating change as failure.",
    "Pick a date to review one choice.",
    "reflection",
  ],
  [
    6,
    "Longer term: don’t postpone all of living.",
    "Preparing for a better future can sometimes crowd out a meaningful present. There are no guaranteed outcomes to wait for here.",
    "What small part of that future can exist now?",
    "challenge",
  ],
  [
    7,
    "Choose a practice, not a perfect philosophy.",
    "A small act aligned with your values can be more meaningful than finding the ideal explanation for your life.",
    "Turn one value into a repeatable action.",
    "reflection",
  ],
  [
    7,
    "Purpose can’t excuse every sacrifice.",
    "A meaningful commitment still needs boundaries. Caring for something bigger needn’t mean abandoning yourself.",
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
