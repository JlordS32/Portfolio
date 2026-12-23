import filterpass from "../assets/cases/filterpass-live.webp";
import fatiguesense from "../assets/scenes/fatiguesense.webp";
import hotelWifi from "../assets/scenes/hotel-wifi.webp";
import m365 from "../assets/scenes/m365.webp";
import letGo from "../assets/video/let-go.webp";

export const SKILLS = [
   {
      title: "AI systems",
      image: filterpass,
      isWhole: true,
      shows: "FilterPass, warning about a cloned voice",
      text: "Agents, computer vision and audio models built into a working product.",
      projects: [
         { label: "ClipFarm", href: "#clipfarm" },
         { label: "FilterPass", href: "#filterpass" },
         { label: "FatigueSense", href: "#fatiguesense" },
      ],
   },
   {
      title: "Data analytics",
      image: m365,
      isWhole: true,
      shows: "M365 Reports, licences by product",
      text: "Dashboards and automatic reports from data you already have.",
      projects: [{ label: "M365 Reports", href: "#m365" }],
   },
   {
      title: "Software",
      image: hotelWifi,
      isWhole: true,
      shows: "Hotel Wi-Fi, from guest to online",
      text: "Internal tools and full-stack apps with a database, an API and tests.",
      projects: [
         { label: "Hotel Wi-Fi", href: "#hotel-wifi" },
         { label: "Invoice App", href: "#invoice-app" },
         { label: "ClipFarm", href: "#clipfarm" },
      ],
   },
   {
      title: "Websites",
      image: fatiguesense,
      isWhole: true,
      shows: "FatigueSense, landing page",
      text: "Landing pages and small sites, designed and built from scratch.",
      projects: [
         { label: "This site's code", href: "https://github.com/JlordS32/Portfolio" },
         { label: "FatigueSense site", href: "https://fatiguesense-landing.vercel.app" },
      ],
   },
   {
      title: "Games",
      image: letGo,
      isWhole: false,
      shows: "Let Go, three moments from one run",
      text: "Playable prototypes and small games for browser and phone.",
      projects: [
         { label: "Let Go", href: "#let-go" },
         { label: "MagiPlant", href: "#magiplant" },
      ],
   },
];

export const PROCESS = [
   {
      title: "Send me the idea",
      text: "A few lines on the problem, who it is for and when you need it.",
   },
   {
      title: "Agree on the plan",
      text: "I reply with what I would build, how long it should take and the price, before any work starts.",
   },
   {
      title: "Try it early",
      text: "You use a working version while it is still easy to change. Then I finish and test it.",
   },
];

export const TOOLS = [
   { area: "Web", names: "React, TypeScript, Tailwind CSS, Node.js, Express, Supabase, SQL" },
   { area: "Mobile", names: "React Native, Expo, Kotlin" },
   { area: "AI", names: "PyTorch, computer vision, audio models, AI coding agents" },
   { area: "Data", names: "Python, Pandas, SQL, Jupyter, Plotly Dash" },
   { area: "Games", names: "Unity, C#, Canvas" },
];
