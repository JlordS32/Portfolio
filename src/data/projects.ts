import fatiguesense from "../assets/scenes/fatiguesense.webp";
import filterpass from "../assets/scenes/filterpass.webp";
import hotelWifi from "../assets/cases/hotel-wifi.webp";
import hotelWifiSmall from "../assets/scenes/hotel-wifi.webp";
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
   small?: string;
   video?: { src: string; hasTrailer?: boolean; startsAt?: number; endsAt?: number };
   credit?: string;
   hasCase?: boolean;
   award?: string;
   proof?: { figure: string; text: string };
   role: string;
   lead: string;
   detail?: string;
   tools?: string;
   alt: string;
   links: { label: string; href: string }[];
   steps?: { title: string; text: string }[];
};

export const PROJECTS: Project[] = [
   {
      id: "clipfarm",
      hasCase: true,
      title: "ClipFarm",
      image: clipfarmPoster,
      video: { src: clipfarmTrailer, hasTrailer: true, startsAt: 23, endsAt: 35 },
      credit: "Some app screens use sample data. Stream footage: Kai Cenat Live on YouTube. Not affiliated with or endorsed by Kai Cenat.",
      role: "Solo build, open source",
      lead: "Turns long streams into short vertical clips.",
      detail:
         "I built the Python backend and the web app. AI can pick the cut, but code checks every answer.",
      tools: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript",
      alt: "ClipFarm trailer",
      links: [
         { label: "Code", href: "https://github.com/JlordS32/clipfarm-backend" },
      ],
      steps: [
         {
            title: "Find",
            text: "By loudness, replays and chat.",
         },
         {
            title: "Cut",
            text: "To vertical video, with word by word captions.",
         },
         {
            title: "Recover",
            text: "PostgreSQL holds the job queue, so a crash never loses work.",
         },
         {
            title: "Approve",
            text: "Nothing goes out without your yes.",
         },
      ],
   },
   {
      id: "hotel-wifi",
      hasCase: true,
      title: "Hotel Wi-Fi",
      image: hotelWifi,
      small: hotelWifiSmall,
      role: "Led the build at my IT job",
      lead: "Creates a Wi-Fi login for every hotel guest.",
      proof: {
         figure: "Live at 2 hotels",
         text: "A browser extension passes on the guest's details, so nobody types them in by hand.",
      },
      alt: "Diagram: a browser extension passes on the guest details, the Wi-Fi app makes the account, Active Directory and RADIUS check the login, and the guest is online",
      links: [],
   },
   {
      id: "m365",
      hasCase: true,
      proof: {
         figure: "No more hand-built reports",
         text: "Live licence data goes in and a PDF for the client comes out.",
      },
      title: "M365 Reports",
      image: m365,
      role: "Built at my IT job",
      lead: "Microsoft 365 licence reports without the manual work.",
      alt: "Bar chart of Microsoft 365 licences assigned by product, with sample data",
      links: [],
   },
   {
      id: "filterpass",
      hasCase: true,
      award: "Runner-up, Best Project Idea 2026",
      title: "FilterPass",
      image: filterpass,
      role: "Led a team of three",
      proof: {
         figure: "About 90%",
         text: "accurate on 148,176 test clips, with a model under a third the size of the best one.",
      },
      lead: "Catches AI deepfake voices in live audio.",
      alt: "FilterPass scoring a voice 0.87, likely synthetic, with demo data",
      links: [],
   },
   {
      id: "let-go",
      title: "Let Go",
      image: letGoPoster,
      video: { src: letGoClip },
      role: "Core game built in 3 hours",
      lead: "A one-thumb climbing game.",
      detail:
         "Swing round a star, let go on the gold, stay above the water. I designed it, built it with AI coding tools, and had automated players test how hard it is.",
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
         "I built the model training, the live demo and the landing page. Still in development.",
      alt: "FatigueSense landing page",
      links: [
         { label: "Visit the site", href: "https://fatiguesense-landing.vercel.app" },
         { label: "Code", href: "https://github.com/Fatigue-Sense/fatigue-sense" },
      ],
   },
   {
      id: "invoice-app",
      title: "Invoice App",
      image: invoiceApp,
      role: "Solo build, full stack",
      lead: "Invoicing for freelancers and small studios.",
      detail:
         "A React web app with its own API, database and automated tests.",
      alt: "Invoice App showing totals and a list of invoices",
      links: [
         { label: "App code", href: "https://github.com/JlordS32/invoice-app" },
         { label: "API code", href: "https://github.com/JlordS32/invoice-app-backend" },
      ],
   },
   {
      id: "magiplant",
      title: "MagiPlant",
      image: magiplant,
      role: "Team lead, game programmer",
      lead: "Tower defence that began at a 36-hour game jam.",
      detail:
         "I led a team of three and built the core systems in Unity.",
      alt: "MagiPlant with towers along a lit path",
      links: [
         { label: "Play the jam demo", href: "https://jlords32.itch.io/magiplant" },
         { label: "Code", href: "https://github.com/MeNMaHomies/MagiPlant" },
      ],
   },
];
