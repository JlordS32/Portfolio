import clipFarm from "../assets/img/clipfarm.webp";
import clipFarmLayout from "../assets/img/clipfarm-layout.webp";
import fatigueSense from "../assets/img/fatiguesense.webp";
import filterPass from "../assets/img/filterpass.webp";
import invoiceApp from "../assets/img/invoice-app.webp";
import letGoOne from "../assets/img/let-go-1.webp";
import letGoTwo from "../assets/img/let-go-2.webp";
import letGoThree from "../assets/img/let-go-3.webp";
import letGoFour from "../assets/img/let-go-4.webp";
import m365 from "../assets/img/m365.webp";
import magiPlant from "../assets/img/magiplant.webp";

export type Project = {
   title: string;
   lead: string;
   detail: string;
   tools: string;
   images: string[];
   size: [width: number, height: number];
   alt: string;
   layout: "pair" | "columns" | "wide" | "left" | "right";
   links: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
   {
      title: "ClipFarm",
      lead: "Turns long streams into short vertical clips.",
      detail:
         "It scans a recording for the moments worth keeping, cuts and captions them, and waits for you to approve each one. AI can choose the cut and write the title. I built the backend and the web app, and it all runs on your own computer.",
      tools: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript",
      images: [clipFarm, clipFarmLayout],
      size: [1920, 1200],
      alt: "ClipFarm showing a finished vertical clip, ready to approve",
      layout: "pair",
      links: [
         { label: "Backend code", href: "https://github.com/JlordS32/clipfarm-backend" },
         { label: "Web app code", href: "https://github.com/JlordS32/clipfarm-night-studio" },
      ],
   },
   {
      title: "Invoice App",
      lead: "Invoicing for freelancers and small studios.",
      detail:
         "Create and track invoices, keep a client directory, see what is overdue, and design the invoice your clients receive. The React frontend talks to a separate API with validated requests, database migrations and an automated test suite.",
      tools: "React, TypeScript, Tailwind CSS, TanStack Query, Express, SQLite, Drizzle ORM",
      images: [invoiceApp],
      size: [1440, 900],
      alt: "Invoice App showing totals and a list of invoices",
      layout: "right",
      links: [
         { label: "App code", href: "https://github.com/JlordS32/invoice-app" },
         { label: "API code", href: "https://github.com/JlordS32/invoice-app-backend" },
      ],
   },
   {
      title: "FilterPass",
      lead: "Catches AI deepfake voices in live audio.",
      detail:
         "A team research project. I built most of the mobile app, including a native Android module that captures microphone and call audio, and the pipeline that benchmarks our detection model against published ones.",
      tools: "React Native, Expo, TypeScript, Kotlin, WebSockets, PyTorch",
      images: [filterPass],
      size: [1440, 900],
      alt: "FilterPass live monitor with a microphone button",
      layout: "left",
      links: [
         { label: "App code", href: "https://github.com/MeNMaHomies/filterpass-mobile" },
         { label: "Benchmark code", href: "https://github.com/MeNMaHomies/filterpass-benchmark" },
      ],
   },
   {
      title: "Let Go",
      lead: "A one-thumb climbing game.",
      detail:
         "Hold to swing round a star, let go on the gold, and stay above the rising water. I designed it and built the core game in 3 hours with AI coding tools, in plain JavaScript with no engine. After that came the hardening, an online leaderboard and automated players that test how hard it is.",
      tools: "JavaScript, Canvas, Android, Supabase, Playwright",
      images: [letGoOne, letGoTwo, letGoThree, letGoFour],
      size: [720, 1280],
      alt: "Let Go being played in four of its worlds",
      layout: "columns",
      links: [
         { label: "Play Let Go", href: "https://jlords32.itch.io/let-go" },
         { label: "Code", href: "https://github.com/JlordS32/let-go" },
      ],
   },
   {
      title: "FatigueSense",
      lead: "Reads mental fatigue through a webcam.",
      detail:
         "I lead this team project. Computer vision models read the eyes, mouth and posture, and a recurrent network turns the last 30 seconds into a focus score. I also built the landing page, with a waitlist and feedback forms.",
      tools: "Python, PyTorch, MediaPipe, YOLO, React, Supabase",
      images: [fatigueSense],
      size: [1440, 900],
      alt: "FatigueSense landing page",
      layout: "right",
      links: [
         { label: "Visit the site", href: "https://fatiguesense-landing.vercel.app" },
         { label: "Code", href: "https://github.com/Fatigue-Sense/fatigue-sense" },
      ],
   },
   {
      title: "MagiPlant",
      lead: "Tower defence that began at a 36-hour game jam.",
      detail:
         "Farm sun and water by day to grow your tree, then defend it from endless waves of enemies by night. I led a team of three and engineered the core systems, including the enemy pathfinding.",
      tools: "Unity, C#, Unity UI Toolkit, A* pathfinding, 2D tilemaps",
      images: [magiPlant],
      size: [1029, 572],
      alt: "MagiPlant with towers along a lit path",
      layout: "wide",
      links: [
         { label: "Play the jam demo", href: "https://jlords32.itch.io/magiplant" },
         { label: "Code", href: "https://github.com/MeNMaHomies/MagiPlant" },
      ],
   },
   {
      title: "M365 Reports",
      lead: "Microsoft 365 licence reports without the manual work.",
      detail:
         "A desktop app for IT admins. It pulls licence and user data from the Microsoft Graph API, charts it on a dashboard, and generates the PDF report a client receives.",
      tools: "Python, Plotly Dash, Flask, Pandas, Microsoft Graph API",
      images: [m365],
      size: [1646, 809],
      alt: "Report builder with a sample PDF preview",
      layout: "left",
      links: [],
   },
];
