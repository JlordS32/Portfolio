import { FRAMES } from "./frames";

export type StoryChapter = {
   label: string;
   title: string;
   text: string;
   frames: string[];
   size: number;
   from: number;
   to: number;
};

export const STORY: StoryChapter[] = [
   {
      label: "Phone",
      title: "It started with a brick phone.",
      text: "I grew up in a remote village where the internet was barely a thing. While everyone else seemed to have the latest smartphone, I was setting high scores in Snake and Space Invaders.",
      frames: FRAMES.heroSmall,
      size: 720,
      from: 1,
      to: 0.1,
   },
   {
      label: "Laptop",
      title: "Then came a pink laptop.",
      text: "The day my mom brought home a bright pink ASUS, opening it felt like unlocking a door to a bigger world. I didn't know how to code yet, but I was hooked.",
      frames: FRAMES.laptop,
      size: 760,
      from: 0,
      to: 1,
   },
   {
      label: "Python",
      title: "Python made it click.",
      text: "My first try, HTML and CSS in Year 8, was a struggle, and I walked away thinking tech wasn't for me. Then at TAFE I printed Hello World in Python and got the same rush as opening that laptop.",
      frames: FRAMES.prompt,
      size: 760,
      from: 0,
      to: 1,
   },
   {
      label: "AI",
      title: "Now I work with AI.",
      text: "I'm in Computing Science (Honours) at UTS, majoring in AI. With my teams, I build models that spot fatigue through a webcam and catch deepfake voices in live audio.",
      frames: FRAMES.core,
      size: 760,
      from: 0,
      to: 1,
   },
];

export const RESPONSIBILITIES = [
   "I built and shipped M365 Reports, which replaced a manual reporting job.",
   "I averaged 12 support tickets a day, and up to 50 on the busiest.",
   "I led on-site rollouts of new systems, and fixed what broke along the way.",
];

export const EDUCATION = [
   {
      title: "Computing Science (Honours), AI major",
      place: "University of Technology Sydney, 2025 to 2027",
   },
   { title: "Dean's List, twice", place: "UTS (2025) and Western Sydney University (2024)" },
   { title: "USYD Coding Fest 2026", place: "Runner-up, Best Project Idea, for FilterPass" },
   {
      title: "Certificate III in IT (Networking)",
      place: "TAFE NSW",
   },
];
