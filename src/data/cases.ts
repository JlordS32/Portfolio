import clipfarmLayout from "../assets/cases/clipfarm-layout.webp";
import clipfarmLayoutSmall from "../assets/cases/clipfarm-layout-small.webp";
import clipfarmReview from "../assets/cases/clipfarm-review.webp";
import clipfarmReviewSmall from "../assets/cases/clipfarm-review-small.webp";
import filterpassLive from "../assets/cases/filterpass-live.webp";
import hotelDashboardSmall from "../assets/cases/hotel-dashboard-small.webp";
import hotelDashboard from "../assets/cases/hotel-dashboard.webp";
import hotelGuestsSmall from "../assets/cases/hotel-guests-small.webp";
import hotelGuests from "../assets/cases/hotel-guests.webp";
import hotelWifi from "../assets/cases/hotel-wifi.webp";
import hotelWifiSmall from "../assets/scenes/hotel-wifi.webp";
import m365ChartSmall from "../assets/cases/m365-chart-small.webp";
import m365Chart from "../assets/cases/m365-chart.webp";
import { CODING_FEST } from "./links";

export type Shot = { src: string; small?: string; alt: string; caption: string; width: number; height: number };

export type Case = {
   id: string;
   title: string;
   summary: string;
   facts: { label: string; value: string }[];
   shots: Shot[];
   flow?: { title: string; text: string }[];
   parts: { title: string; text: string; isKey?: boolean }[];
   links: { label: string; href: string }[];
   hasQuote?: boolean;
};

export const CASES: Case[] = [
   {
      id: "clipfarm",
      title: "ClipFarm",
      summary:
         "A tool that watches long streams, finds the moments worth keeping, and turns them into captioned vertical clips.",
      facts: [
         { label: "My part", value: "Everything: backend, web app and design" },
         { label: "Time", value: "10 days, November 2026" },
         { label: "Checked by", value: "700+ automated tests" },
         { label: "Built with", value: "Python, FastAPI, PostgreSQL, FFmpeg, React, TypeScript" },
      ],
      shots: [
         {
            src: clipfarmReview,
            small: clipfarmReviewSmall,
            alt: "ClipFarm's review screen, with a finished vertical clip and buttons to approve or reject it",
            caption: "Every finished clip waits here for a yes or a no. Demo data.",
            width: 1800,
            height: 1125,
         },
         {
            src: clipfarmLayout,
            small: clipfarmLayoutSmall,
            alt: "ClipFarm's layout editor, with webcam and gameplay panels and a sample caption",
            caption: "The layout editor. You place the webcam, gameplay and captions yourself. Demo data.",
            width: 1800,
            height: 1125,
         },
      ],
      flow: [
         { title: "Listen", text: "Scan a recording from YouTube or Twitch." },
         { title: "Rank", text: "Score moments by loudness, replays and chat." },
         { title: "Cut", text: "Render a vertical clip with word by word captions." },
         { title: "Approve", text: "Nothing goes out until the owner says yes." },
      ],
      parts: [
         {
            title: "The problem",
            text: "A stream can run for six hours, and only a few moments are worth sharing. Someone has to find them, cut them and caption them by hand.",
         },
         {
            title: "What I built",
            text: "A Python backend that does the finding, cutting and captioning, and a web app to review the results. The work sits in a PostgreSQL queue, so a crash or a restart picks up where it stopped.",
         },
         {
            title: "The decision that mattered",
            text: "AI suggests, code decides. A model can propose a cut and a title, but my code checks every answer before it is used. Turn the AI off and clips still render.",
            isKey: true,
         },
         {
            title: "When something breaks",
            text: "Capture, scanning and rendering run as separate processes. If one dies, the others carry on, and an old worker can't overwrite a newer result.",
         },
         {
            title: "Where it stands",
            text: "Free, open source, built on one Claude Pro plan and running on a normal Windows PC. It is still early: uploading to social accounts has mostly been tested against stand-in services.",
         },
      ],
      links: [
         { label: "Backend code", href: "https://github.com/JlordS32/clipfarm-backend" },
         { label: "Web app code", href: "https://github.com/JlordS32/clipfarm-night-studio" },
      ],
   },
   {
      id: "hotel-wifi",
      title: "Hotel Wi-Fi",
      summary:
         "An app that creates a Wi-Fi account for each hotel guest, with no manual data entry.",
      facts: [
         { label: "My part", value: "Led the build and ran the release" },
         { label: "For", value: "Pacific Data Solutions, the IT company I worked for" },
         { label: "Result", value: "Live at two hotels" },
         { label: "Built with", value: "C#, ASP.NET Core, Active Directory, RADIUS, IIS" },
      ],
      shots: [
         {
            src: hotelDashboard,
            small: hotelDashboardSmall,
            alt: "The app's dashboard with sample data: guest totals, two weeks of occupancy and the next checkouts",
            caption: "The app's dashboard, redrawn with sample data to keep real guests private.",
            width: 2145,
            height: 1344,
         },
         {
            src: hotelGuests,
            small: hotelGuestsSmall,
            alt: "The guest list, with search, date filters, room numbers, stay dates and status",
            caption: "Every guest account in one list, with search, filters, export and walk-ins. Also redrawn with sample data.",
            width: 1890,
            height: 1185,
         },
         {
            src: hotelWifi,
            small: hotelWifiSmall,
            alt: "Diagram: a browser extension passes on the guest details, the Wi-Fi app creates the account, Active Directory and RADIUS check the login, and the guest is online",
            caption: "How the pieces fit behind the screens.",
            width: 2000,
            height: 900,
         },
      ],
      parts: [
         {
            title: "The problem",
            text: "Every guest needs their own Wi-Fi login. Making one meant typing the guest's details in by hand.",
         },
         {
            title: "What I built",
            text: "I led the build of a C# and ASP.NET Core app that creates guest accounts across Active Directory and RADIUS, the systems that decide who gets on the network. I also ran the production release: the IIS web server, the security certificates and the DNS records.",
         },
         {
            title: "The decision that mattered",
            text: "A browser extension hands the guest's details to the app. That removed the manual data entry step, and the typing mistakes that can come with it.",
            isKey: true,
         },
      ],
      links: [],
   },
   {
      id: "m365",
      title: "M365 Reports",
      summary:
         "A desktop app that turns live Microsoft 365 licence data into a PDF report a client can read.",
      facts: [
         { label: "My part", value: "Built and shipped it" },
         { label: "For", value: "Pacific Data Solutions, the IT company I worked for" },
         { label: "Result", value: "Replaced a manual reporting job" },
         { label: "Built with", value: "Python, Pandas, Plotly Dash, Flask, Microsoft Graph API" },
      ],
      shots: [
         {
            src: m365Chart,
            small: m365ChartSmall,
            alt: "Bar chart of Microsoft 365 licences by product, from most to fewest assigned",
            caption: "The report's licence chart, redrawn here so it is easy to read. Sample data.",
            width: 2000,
            height: 1000,
         },
      ],
      flow: [
         { title: "Connect", text: "Ask Microsoft's Graph API for live licence data." },
         { title: "Clean", text: "Sort it into products and totals with Pandas." },
         { title: "Chart", text: "Show it on a dashboard to check." },
         { title: "Report", text: "Write the PDF the client receives." },
      ],
      parts: [
         {
            title: "The problem",
            text: "Clients pay for many kinds of Microsoft 365 licence. Showing them what they had meant putting a report together by hand.",
         },
         {
            title: "What I built",
            text: "A desktop app that fetches the numbers itself, charts them, and writes the finished PDF. I made it for work, so the code stays private, but I can walk you through it on a call.",
         },
         {
            title: "The decision that mattered",
            text: "The report starts from live data, not from a spreadsheet someone keeps up to date. There is nothing to copy across, so there is nothing to copy wrong.",
            isKey: true,
         },
      ],
      links: [],
   },
   {
      id: "filterpass",
      title: "FilterPass",
      summary:
         "A phone app that listens to live audio and warns you when a voice was probably made by AI.",
      facts: [
         { label: "My part", value: "Led a team of three, built most of the mobile app" },
         { label: "Award", value: "Runner-up, Best Project Idea, USYD Coding Fest 2026" },
         { label: "Result", value: "About 90% accurate on 148,176 test clips" },
         { label: "Built with", value: "React Native, Expo, TypeScript, Kotlin, WebSockets, PyTorch" },
      ],
      shots: [
         {
            src: filterpassLive,
            alt: "FilterPass listening live and marking a voice as likely synthetic, with a confidence of 0.87",
            caption: "Listening live. The dial turns red when a voice looks synthetic. Demo data.",
            width: 900,
            height: 1835,
         },
      ],
      flow: [
         { title: "Capture", text: "Take in audio from the phone, live." },
         { title: "Stream", text: "Send it on in short chunks." },
         { title: "Score", text: "A PyTorch model rates each chunk." },
         { title: "Warn", text: "Show one clear answer on the screen." },
      ],
      parts: [
         {
            title: "The problem",
            text: "AI can copy a voice well enough to fool someone on a call. A warning only helps if it comes while the person is still talking.",
         },
         {
            title: "What I built",
            text: "Most of the mobile app, including the Android module in Kotlin that captures call audio, and the pipeline that benchmarks our model.",
         },
         {
            title: "How we checked it",
            text: "We measured it on 148,176 clips against published models. The best one got 94%. Ours got about 90%, at less than a third of the size.",
            isKey: true,
         },
         {
            title: "The trade-off",
            text: "Our model is about four points behind the best one on accuracy. It is also far smaller, which makes it cheaper and lighter to run.",
         },
         {
            title: "Where it stands",
            text: "A working research project, with the app and the benchmark both on GitHub. The judges at USYD Coding Fest 2026 named it runner-up for Best Project Idea.",
         },
      ],
      hasQuote: true,
      links: [
         { label: "App code", href: "https://github.com/MeNMaHomies/filterpass-mobile" },
         { label: "Benchmark code", href: "https://github.com/MeNMaHomies/filterpass-benchmark" },
         CODING_FEST,
      ],
   },
];
