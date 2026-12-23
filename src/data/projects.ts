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
   proof?: { figure: string; text: string };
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
         "It finds the moments worth keeping, then cuts and captions them. I built the Python backend and the web app. AI can pick the cut, but code checks every answer.",
      tools: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript",
      alt: "ClipFarm trailer",
      links: [
         { label: "Backend code", href: "https://github.com/JlordS32/clipfarm-backend" },
         { label: "Web app code", href: "https://github.com/JlordS32/clipfarm-night-studio" },
      ],
      steps: [
         {
            title: "Find",
            text: "By loudness, most replayed graph and chat.",
         },
         {
            title: "Cut",
            text: "To vertical video, with word by word captions.",
         },
         {
            title: "Recover",
            text: "A crash never loses a job or runs it twice at once.",
         },
         {
            title: "Approve",
            text: "Nothing goes out without your yes.",
         },
      ],
   },
   {
      id: "m365",
      title: "M365 Reports",
      image: m365,
      role: "Built at my day job",
      proof: {
         figure: "Data to PDF",
         text: "in one app, in place of putting each client report together by hand.",
      },
      lead: "Microsoft 365 licence reports without the manual work.",
      detail:
         "Built for Pacific Data Solutions, the IT company I work for. It pulls licence data from the Microsoft Graph API, charts it, and writes the PDF report a client receives.",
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
      proof: {
         figure: "About 90%",
         text: "accurate on 148,176 test clips. The best published model reached 94%, at over three times the size.",
      },
      lead: "Catches AI deepfake voices in live audio.",
      detail:
         "I built most of the mobile app, including the Android module that captures call audio, and the benchmark pipeline.",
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
         "Swing round a star, let go on the gold, stay above the water. I designed it and built it with AI coding tools, in plain JavaScript with no engine. Automated players test how hard it is.",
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
