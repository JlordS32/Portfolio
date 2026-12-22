import { FRAMES } from "./frames";

export type StoryChapter = {
   title: string;
   text: string;
   frames: string[];
   size: number;
   from: number;
   to: number;
};

export const STORY: StoryChapter[] = [
   {
      title: "It started with a brick phone.",
      text: "I grew up in a remote village where the internet was barely a thing. While everyone else seemed to have the latest smartphone, I was setting high scores in Snake and Space Invaders.",
      frames: FRAMES.hero,
      size: 1080,
      from: 1,
      to: 0.1,
   },
   {
      title: "Then came a pink laptop.",
      text: "The day my mom brought home a bright pink ASUS, opening it felt like unlocking a door to a bigger world. I didn't know how to code yet, but I was hooked.",
      frames: FRAMES.laptop,
      size: 760,
      from: 0,
      to: 1,
   },
   {
      title: "Python made it click.",
      text: "My first try, HTML and CSS in Year 8, was a struggle, and I walked away thinking tech wasn't for me. Then at TAFE I printed Hello World in Python and got the same rush as opening that laptop.",
      frames: FRAMES.prompt,
      size: 760,
      from: 0,
      to: 1,
   },
   {
      title: "Now I work with AI.",
      text: "I'm in Computer Science (Honours) at UTS, majoring in AI. With my teams, I build models that spot fatigue through a webcam and catch deepfake voices in live audio.",
      frames: FRAMES.core,
      size: 760,
      from: 0,
      to: 1,
   },
];

export const RESPONSIBILITIES = [
   "Delivered technical support for 30+ client environments, resolving hardware, software, and network issues.",
   "Managed client servers, automated tasks, and optimized IT processes to enhance efficiency.",
   "Led on-site deployments and troubleshooting for new systems, networks, and infrastructure rollouts.",
   "Built and deployed custom client software as part of internal projects.",
   "Produced a hardware/IT lifecycle forecast report for a client to guide upgrades and budgeting.",
];
