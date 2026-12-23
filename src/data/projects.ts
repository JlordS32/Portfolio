import fatiguesense from "../assets/scenes/fatiguesense.webp";
import filterpass from "../assets/scenes/filterpass.webp";
import invoiceApp from "../assets/scenes/invoice-app.webp";
import m365 from "../assets/scenes/m365.webp";
import magiplant from "../assets/scenes/magiplant.webp";
import clipfarmTrailer from "../assets/video/clipfarm-trailer.mp4";
import clipfarmPoster from "../assets/video/clipfarm-trailer.webp";
import letGoClip from "../assets/video/let-go.mp4";
import letGoPoster from "../assets/video/let-go.webp";

export type Project = {
   id: string;
   title: string;
   image: string;
   video?: { src: string; hasSound?: boolean };
   note?: string;
   role: string;
   lead: string;
   detail: string;
   tools: string;
   alt: string;
   links: { label: string; href: string }[];
   steps?: { title: string; text: string }[];
};

export const PROJECTS: Project[] = [
   {
      id: "clipfarm",
      title: "ClipFarm",
      image: clipfarmPoster,
      video: { src: clipfarmTrailer, hasSound: true },
      note: "Some app screens use sample data. Stream footage: Kai Cenat Live on YouTube. Not affiliated with or endorsed by Kai Cenat.",
      role: "Solo build, open source",
      lead: "Turns long streams into short vertical clips.",
      detail:
         "It scans a recording for the moments worth keeping, cuts and captions them, and waits for you to approve each one. I built both halves: a Python backend and the web app you review clips in. AI can choose the cut and write the title, but code checks every answer before it is used.",
      tools: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript",
      alt: "ClipFarm trailer",
      links: [
         { label: "Backend code", href: "https://github.com/JlordS32/clipfarm-backend" },
         { label: "Web app code", href: "https://github.com/JlordS32/clipfarm-night-studio" },
      ],
      steps: [
         {
            title: "Find",
            text: "Ranks moments by loudness, the most replayed graph and chat activity.",
         },
         {
            title: "Cut",
            text: "Renders 1080 x 1920 clips with word by word captions and a webcam layout.",
         },
         {
            title: "Recover",
            text: "Jobs are leased from PostgreSQL, so work survives a crash and is never done twice at once.",
         },
         {
            title: "Approve",
            text: "You watch, trim or reject each clip. Nothing goes out without a yes.",
         },
      ],
   },
   {
      id: "m365",
      title: "M365 Reports",
      image: m365,
      role: "Built at my day job",
      lead: "Microsoft 365 licence reports without the manual work.",
      detail:
         "I built this desktop app for Pacific Data Solutions, the IT company I work for. It pulls licence and user data from the Microsoft Graph API, charts it on a dashboard, and writes the PDF report a client receives.",
      tools: "Python, Plotly Dash, Flask, Pandas, Microsoft Graph API",
      alt: "M365 Reports dashboard with a licence chart, using sample data",
      note: "Made for work, so the code stays private.",
      links: [],
   },
   {
      id: "filterpass",
      title: "FilterPass",
      image: filterpass,
      role: "Team research, mobile and benchmarking",
      lead: "Catches AI deepfake voices in live audio.",
      detail:
         "About 90% accurate on 148,176 test clips. The best published model we tested reached 94%, but ours is under a third of its size. I built most of the mobile app, including the native Android module that captures call audio, and the pipeline that ran those benchmarks.",
      tools: "React Native, Expo, TypeScript, Kotlin, WebSockets, PyTorch",
      alt: "FilterPass flagging a likely synthetic voice, next to its session report, with demo data",
      links: [
         { label: "App code", href: "https://github.com/MeNMaHomies/filterpass-mobile" },
         { label: "Benchmark code", href: "https://github.com/MeNMaHomies/filterpass-benchmark" },
      ],
   },
   {
      id: "let-go",
      title: "Let Go",
      image: letGoPoster,
      video: { src: letGoClip },
      role: "Core game built in 3 hours",
      lead: "A one-thumb climbing game.",
      detail:
         "Hold to swing round a star, let go on the gold, and stay above the rising water. I designed it and built it with AI coding tools, in plain JavaScript with no engine. After that came the hardening, an online leaderboard and automated players that test how hard it is.",
      tools: "JavaScript, Canvas, Android, Supabase, Playwright",
      alt: "Let Go gameplay",
      links: [
         { label: "Play Let Go", href: "https://jlords32.itch.io/let-go" },
         { label: "Code", href: "https://github.com/JlordS32/let-go" },
      ],
   },
   {
      id: "fatiguesense",
      title: "FatigueSense",
      image: fatiguesense,
      role: "Team lead",
      lead: "Reads mental fatigue through a webcam.",
      detail:
         "I built the model training pipelines, the live demo and the landing page. The eye model scores 98% on our own test images and 89% on public ones. Still in development.",
      tools: "Python, PyTorch, MediaPipe, YOLO, React, Supabase",
      alt: "FatigueSense landing page and its focus score panel",
      links: [
         { label: "Visit the site", href: "https://fatiguesense-landing.vercel.app" },
         { label: "Code", href: "https://github.com/Fatigue-Sense/fatigue-sense" },
      ],
   },
   {
      id: "magiplant",
      title: "MagiPlant",
      image: magiplant,
      role: "Team lead, game programmer",
      lead: "Tower defence that began at a 36-hour game jam.",
      detail:
         "Farm by day, defend your tree by night. I led a team of three and built the core systems, including the enemy pathfinding.",
      tools: "Unity, C#, Unity UI Toolkit, A* pathfinding, 2D tilemaps",
      alt: "MagiPlant with towers along a lit path",
      links: [
         { label: "Play the jam demo", href: "https://jlords32.itch.io/magiplant" },
         { label: "Code", href: "https://github.com/MeNMaHomies/MagiPlant" },
      ],
   },
   {
      id: "invoice-app",
      title: "Invoice App",
      image: invoiceApp,
      role: "Solo build, full stack",
      lead: "Invoicing for freelancers and small studios.",
      detail:
         "Track invoices, clients and what is overdue, and design the invoice your clients receive. Built with its own API, database and automated tests.",
      tools: "React, TypeScript, Tailwind CSS, TanStack Query, Express, SQLite, Drizzle ORM",
      alt: "Invoice App showing totals and a list of invoices",
      links: [
         { label: "App code", href: "https://github.com/JlordS32/invoice-app" },
         { label: "API code", href: "https://github.com/JlordS32/invoice-app-backend" },
      ],
   },
];
