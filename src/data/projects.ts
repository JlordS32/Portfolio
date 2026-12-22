import clipfarm from "../assets/scenes/clipfarm.webp";
import fatiguesense from "../assets/scenes/fatiguesense.webp";
import filterpass from "../assets/scenes/filterpass.webp";
import invoiceApp from "../assets/scenes/invoice-app.webp";
import letGo from "../assets/scenes/let-go.webp";
import m365 from "../assets/scenes/m365.webp";
import magiplant from "../assets/scenes/magiplant.webp";

export type Project = {
   id: string;
   title: string;
   image: string;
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
      image: clipfarm,
      role: "Solo build, open source",
      lead: "Turns long streams into short vertical clips.",
      detail:
         "It scans a recording for the moments worth keeping, cuts and captions them, and waits for you to approve each one. I built both halves: a Python backend and the web app you review clips in. AI can choose the cut and write the title, but code checks every answer before it is used.",
      tools: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript",
      alt: "ClipFarm showing a finished vertical clip, ready to approve",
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
      id: "invoice-app",
      title: "Invoice App",
      image: invoiceApp,
      role: "Solo build, full stack",
      lead: "Invoicing for freelancers and small studios.",
      detail:
         "Create and track invoices, keep a client directory, see what is overdue, and design the invoice your clients receive. The React frontend talks to a separate API with validated requests, database migrations and an automated test suite.",
      tools: "React, TypeScript, Tailwind CSS, TanStack Query, Express, SQLite, Drizzle ORM",
      alt: "Invoice App showing totals and a list of invoices",
      links: [
         { label: "App code", href: "https://github.com/JlordS32/invoice-app" },
         { label: "API code", href: "https://github.com/JlordS32/invoice-app-backend" },
      ],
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
      image: letGo,
      role: "Core game built in 3 hours",
      lead: "A one-thumb climbing game.",
      detail:
         "Hold to swing round a star, let go on the gold, and stay above the rising water. I designed it and built it with AI coding tools, in plain JavaScript with no engine. After that came the hardening, an online leaderboard and automated players that test how hard it is.",
      tools: "JavaScript, Canvas, Android, Supabase, Playwright",
      alt: "Let Go being played in four of its worlds",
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
         "Computer vision reads the eyes, mouth and posture, and a recurrent network turns the last 30 seconds into a focus score. The eye model is 98% accurate on our own test images and 89% on public ones it had to generalise to. Still in development. I also built the landing page.",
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
         "Farm sun and water by day to grow your tree, then defend it from endless waves of enemies by night. I led a team of three and engineered the core systems, including the enemy pathfinding.",
      tools: "Unity, C#, Unity UI Toolkit, A* pathfinding, 2D tilemaps",
      alt: "MagiPlant with towers along a lit path",
      links: [
         { label: "Play the jam demo", href: "https://jlords32.itch.io/magiplant" },
         { label: "Code", href: "https://github.com/MeNMaHomies/MagiPlant" },
      ],
   },
   {
      id: "m365",
      title: "M365 Reports",
      image: m365,
      role: "Built at my day job",
      lead: "Microsoft 365 licence reports without the manual work.",
      detail:
         "An internal desktop app I built at Pacific Data Solutions. It pulls licence and user data from the Microsoft Graph API, charts it on a dashboard, and writes the PDF report a client receives. The code is private.",
      tools: "Python, Plotly Dash, Flask, Pandas, Microsoft Graph API",
      alt: "M365 Reports dashboard with a licence chart, using sample data",
      links: [],
   },
];
