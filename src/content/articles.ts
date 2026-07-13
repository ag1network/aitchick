import type { Category } from '@/lib/site';

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'placeholder'; label: string; text: string };

export type Article = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string; // ISO YYYY-MM-DD
  readingMinutes: number;
  body: ArticleBlock[];
};

// Order roughly matches publish date; most recent first.
export const articles: Article[] = [
  {
    id: 1,
    slug: 'employee-25-years-still-need-the-form',
    title: 'The Employee Has Worked Here 25 Years. I Still Need the Form.',
    description:
      "Why IT still asks for the form when 'everyone knows this person.' Access, audit trails, and the reason 'we've always done it that way' isn't going away.",
    category: 'Real IT',
    date: '2026-07-10',
    readingMinutes: 5,
    body: [
      {
        type: 'p',
        text: "Every IT person has heard this one. 'They've been here 25 years. Just give them access.' Sometimes it's a manager. Sometimes it's the person themselves. Sometimes it's a director, which is worse.",
      },
      {
        type: 'p',
        text: "The answer is still the form. Not because IT loves paperwork. Because access has to leave a trail.",
      },
      { type: 'h2', text: "Why the form exists in the first place" },
      {
        type: 'p',
        text: "The form is not there to slow you down. It exists because someone in the room has to be accountable for the access being granted. That person is almost never IT. IT executes the request. Somebody with authority requests it, and their name lives on the ticket.",
      },
      {
        type: 'p',
        text: "If a former employee walks out with a customer list, or an active employee gets into a system they should not be in, the first question auditors ask is who approved the access. 'They already had it' is not an answer. 'They've been here forever' is not an answer either.",
      },
      { type: 'h2', text: "What actually changes when you skip the form" },
      {
        type: 'p',
        text: "Nothing, until it does. When nothing goes wrong, skipping the form saves ten minutes. When something does go wrong, skipping it costs your company an audit finding, a compliance violation, or in a bad case, a lawsuit.",
      },
      {
        type: 'placeholder',
        label: 'Story: real example',
        text: 'Add a specific personal example from your 20+ years in IT here. A time when the form saved somebody, or a time when skipping it caused a mess. Keep it anonymized and vague enough not to expose any current or former employer.',
      },
      { type: 'h2', text: "The short version" },
      {
        type: 'p',
        text: "Time in the company is not the same as authorization. The form is not the enemy. If it feels annoying, that means the process is doing its job.",
      },
    ],
  },
  {
    id: 2,
    slug: 'your-wifi-problem-probably-isnt-your-internet',
    title: "Your Wi-Fi Problem Probably Isn't Your Internet.",
    description:
      "Slow streaming, dropped video calls, that one corner where nothing works. Nine times out of ten it isn't your ISP. Here's what to actually look at first.",
    category: 'Real IT',
    date: '2026-07-06',
    readingMinutes: 6,
    body: [
      {
        type: 'p',
        text: "People call their internet provider because streaming buffers or a video call drops in the kitchen. Then they pay for a faster plan and get exactly the same problems. The internet was almost never the issue. The Wi-Fi was.",
      },
      { type: 'h2', text: "Internet vs Wi-Fi is not the same thing" },
      {
        type: 'p',
        text: "Your ISP delivers a signal to a modem. That modem hands it off to a router. The router broadcasts Wi-Fi to your house. Any of these can be the weak link. Most of the time it is the last one.",
      },
      { type: 'h2', text: "The check-list I actually run" },
      {
        type: 'p',
        text: "First, plug a laptop directly into the modem or router with an Ethernet cable and run a speed test. If the wired result matches the plan you pay for, the internet is fine and Wi-Fi is the problem. If the wired number is bad too, then the ISP is worth calling.",
      },
      {
        type: 'p',
        text: "Second, look at where the router is. If it is in a closet, behind a TV, next to a metal cabinet, or in a corner of the house, congratulations, you are guaranteeing dead zones.",
      },
      {
        type: 'p',
        text: "Third, look at how old the router is. A router from 2015 is not going to give a 2026 house what it needs. This is not a bill from your ISP. This is a physics problem.",
      },
      { type: 'h2', text: "Stop buying Wi-Fi extenders" },
      {
        type: 'p',
        text: "Extenders repeat a bad signal and cut it in half in the process. If you have a large or oddly-shaped space, a proper mesh system will do a better job than three extenders stacked together.",
      },
      {
        type: 'placeholder',
        label: 'Story: real example',
        text: 'Add a specific personal example. A house or office where the internet plan kept getting upgraded and the real problem was router placement, an old router, or an extender chain.',
      },
      { type: 'h2', text: "The short version" },
      {
        type: 'p',
        text: "Before you pay for a faster internet plan, test wired, move the router, and get rid of the extender chain. That fixes most of these.",
      },
    ],
  },
  {
    id: 3,
    slug: 'ai-didnt-build-my-app-i-used-ai-to-build-my-app',
    title: 'AI Didn’t Build My App. I Used AI to Build My App.',
    description:
      "The difference between 'AI built this' and 'I used AI to build this' is the entire job. What that actually looks like when you have been doing this a while.",
    category: 'AI Without the Bullshit',
    date: '2026-07-01',
    readingMinutes: 5,
    body: [
      {
        type: 'p',
        text: 'People love saying an AI built a product. It sounds impressive. It is almost never true.',
      },
      {
        type: 'p',
        text: 'What is actually happening is a person is asking an AI to write code, reading what it writes, running it, catching the parts that are wrong, telling it what to change, checking the change, and repeating that loop hundreds of times.',
      },
      { type: 'h2', text: 'Whose fault is it if the app breaks' },
      {
        type: 'p',
        text: 'When your app breaks, the AI does not get fired. You do. That is the whole reason "I used AI to build my app" is the correct phrasing. You are the one making the decisions. The AI is a very fast, very confident assistant that occasionally lies about how things work.',
      },
      { type: 'h2', text: 'What the AI is genuinely good at' },
      {
        type: 'p',
        text: 'Getting from zero to something. Writing the boring parts fast. Explaining code somebody else wrote. Suggesting a way to structure something. Catching things you missed on a second look. Rewriting an ugly function into a readable one.',
      },
      { type: 'h2', text: 'What the AI is still bad at' },
      {
        type: 'p',
        text: 'Knowing your actual business. Knowing what your users will do. Deciding tradeoffs. Owning the outcome. Being right when it is confidently wrong. That last one gets a lot of people.',
      },
      {
        type: 'placeholder',
        label: 'Story: real example',
        text: 'Add a personal example of something you actually built or automated with AI as part of your workflow. Keep it high level enough that it does not expose confidential work.',
      },
      { type: 'h2', text: 'The short version' },
      {
        type: 'p',
        text: 'AI did not build my app. I built my app. The AI helped. The distinction is not vanity. It is accountability.',
      },
    ],
  },
  {
    id: 4,
    slug: 'why-it-keeps-asking-you-to-submit-a-ticket',
    title: 'Why IT Keeps Asking You to Submit a Ticket.',
    description:
      "It's not IT being lazy. It's IT being organized. What the ticket is actually for, why grabbing someone at their desk backfires, and how to make IT move faster for you.",
    category: 'Real IT',
    date: '2026-06-24',
    readingMinutes: 4,
    body: [
      {
        type: 'p',
        text: "The universal complaint about IT departments: 'Why do I have to submit a ticket? Can't you just fix it?' The version I hear most often ends with 'this will take you two seconds.'",
      },
      {
        type: 'p',
        text: "It rarely takes two seconds. And even when it does, the ticket is not for the tech. The ticket is for you.",
      },
      { type: 'h2', text: 'What a ticket actually does' },
      {
        type: 'p',
        text: "A ticket is a record. It says what you asked for, when you asked, who touched it, what they did, and whether it worked. When the same thing breaks again next week, you or the next tech does not have to start from scratch.",
      },
      {
        type: 'p',
        text: "It also stops you from getting skipped. Hallway requests get remembered until the tech gets pulled into something else. Then they get forgotten. Ticketed requests stay in a queue.",
      },
      { type: 'h2', text: 'Why grabbing someone at their desk backfires' },
      {
        type: 'p',
        text: 'That tech is almost certainly already working on someone else’s problem. If they stop to help you, they now have two half-finished tickets and a third person in the hallway waiting. Everyone gets slower. Not just you.',
      },
      { type: 'h2', text: 'How to actually get IT to move faster' },
      {
        type: 'p',
        text: 'Submit the ticket. Write what the problem is, when it started, and what you already tried. Include a screenshot. Include your extension. That is it.',
      },
      {
        type: 'placeholder',
        label: 'Story: real example',
        text: 'Add a personal example of a hallway request that turned into a mess, or a well-written ticket that got resolved in an hour when it could have taken a day.',
      },
      { type: 'h2', text: 'The short version' },
      {
        type: 'p',
        text: 'Tickets are not the wall between you and IT. They are how IT keeps its promises.',
      },
    ],
  },
  {
    id: 5,
    slug: 'your-ai-agent-is-not-your-cto',
    title: 'Your AI Agent Is Not Your CTO.',
    description:
      "AI agents are impressive. They are not senior engineers, and they are definitely not your CTO. What they are actually doing behind the scenes, and where they still fall over.",
    category: 'AI Without the Bullshit',
    date: '2026-06-16',
    readingMinutes: 6,
    body: [
      {
        type: 'p',
        text: 'AI agents are getting sold like tiny hires. Plug one in, give it a role, and off it goes. Sometimes that works well enough that it feels like magic. Sometimes it torches your codebase quietly and confidently and you do not notice for a week.',
      },
      { type: 'h2', text: 'What the agent is actually doing' },
      {
        type: 'p',
        text: 'Under the marketing, an agent is a loop. It takes a goal, decides on a next step, uses a tool, looks at the result, and decides on the next step. It does that over and over. It is not thinking. It is choosing among options, and it is doing that surprisingly well most of the time.',
      },
      {
        type: 'p',
        text: 'That loop is powerful. It also means the agent will sometimes wander into a bad decision and keep going, because it does not know it has wandered.',
      },
      { type: 'h2', text: 'Where CTO-level judgment still lives' },
      {
        type: 'p',
        text: 'Deciding what to build. Deciding what not to build. Deciding whether the risk of shipping is worth the reward. Deciding when a passing test suite is not actually proof that anything works. Deciding whether a shortcut is going to hurt you in three months. That is the job. AI agents are not there yet.',
      },
      { type: 'h2', text: 'A sanity check I actually use' },
      {
        type: 'p',
        text: 'When an agent tells me it finished a task, I do not celebrate. I go read what it changed. Every time. 245 tests passing is not proof of anything if I have not looked at what got shipped.',
      },
      {
        type: 'placeholder',
        label: 'Story: real example',
        text: 'Add a personal example of an AI agent doing something great or something dangerous during your build workflow, and what you did about it.',
      },
      { type: 'h2', text: 'The short version' },
      {
        type: 'p',
        text: 'Use agents like the sharpest, fastest, most easily distracted engineer you have ever worked with. Then review their work like a senior. That is the job.',
      },
    ],
  },
];

export function getAllArticles(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
