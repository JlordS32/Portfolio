import Card from "../../../components/Card";
import DashboardApp from "../../../assets/img/pds.png";
import MagiPlant from "../../../assets/img/magiplant.png";
import InvoiceApp from "../../../assets/img/invoice-app.webp";
import FilterPass from "../../../assets/img/filterpass.webp";
import FatigueSense from "../../../assets/img/fatiguesense.webp";
import LetGo from "../../../assets/img/let-go.webp";
import CodeIcon from "../../../assets/icons/code.svg?react";
import GlobeIcon from "../../../assets/icons/globe.svg?react";
import { ImageZoom } from "@/components/ui/shadcn-io/image-zoom";
import { cn } from "@/lib/utils";

type Project = {
   title: string;
   description: string;
   techStack: string[];
   imageUrl: string;
   src?: string;
   live?: string;
};

const Projects = () => {
   const projects: Project[] = [
      {
         title: "Invoice App",
         description:
            "An invoicing workspace for freelancers and small studios. Create and track invoices, keep a client directory, see what is overdue, and design the invoice template your clients receive.\n\n The React frontend talks to a separate Express and SQLite API that I designed with validated requests, database migrations and an automated test suite.",
         techStack: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "TanStack Query",
            "Express",
            "SQLite",
            "Drizzle ORM",
            "Vitest",
         ],
         imageUrl: InvoiceApp,
         src: "https://github.com/JlordS32/invoice-app",
      },
      {
         title: "FilterPass",
         description:
            "A mobile app that listens to live audio and scores how likely the voice is to be an AI deepfake. A team research project: I built most of the app, including a native Android module that captures microphone and call audio, and the pipeline that benchmarks our detection model against published ones.\n\n Audio streams to a backend over WebSockets and the score updates in real time.",
         techStack: [
            "React Native",
            "Expo",
            "TypeScript",
            "Kotlin",
            "WebSockets",
            "PyTorch",
         ],
         imageUrl: FilterPass,
         src: "https://github.com/MeNMaHomies/filterpass-mobile",
      },
      {
         title: "FatigueSense",
         description:
            "Real-time mental fatigue monitoring through a webcam, with no wearables. I lead the project: computer vision models read the eyes, mouth and posture, and a recurrent network turns the last 30 seconds into a focus score.\n\n I also built the landing page, with a waitlist and feedback forms backed by Supabase.",
         techStack: [
            "Python",
            "PyTorch",
            "MediaPipe",
            "YOLO",
            "React",
            "Supabase",
            "Vercel",
         ],
         imageUrl: FatigueSense,
         src: "https://github.com/Fatigue-Sense/fatigue-sense",
         live: "https://fatiguesense-landing.vercel.app",
      },
      {
         title: "Let Go",
         description:
            "A one-thumb climbing game that runs in the browser and on Android. Hold to swing around a star, let go at the right moment, and stay above the rising water.\n\n Designed by me and built with AI coding tools in plain JavaScript, with no game engine. It has an online leaderboard and automated players that test the difficulty.",
         techStack: [
            "JavaScript",
            "Canvas",
            "Android",
            "Supabase",
            "Playwright",
         ],
         imageUrl: LetGo,
         live: "https://jlords32.itch.io/let-go",
      },
      {
         title: "Magiplant",
         description:
            "Originally conceived during a 36-hour game jam, Magi Plant is an ambitious genre-bending project that fuses Tower Defense strategy with Roguelike progression and Idle game mechanics. As the Team Lead for a group of three, I directed the technical vision and engineered the core systems in Unity.\n\n The gameplay centers on a fantasy living core mechanic: players utilise a Day/Night cycle to farm 'Sun' and 'Water' resources, strengthening their central tree and boosting passive generation rates before defending against infinite, procedurally escalating waves of enemies by night.\n\n Below is a demo submitted to gamejam, however the current progress of the game is far ahead!",
         techStack: [
            "Unity Engine",
            "C#",
            "Unity UI Toolkit",
            "A* Pathfinding",
            "2D Tilemaps",
         ],
         imageUrl: MagiPlant,
         src: "https://github.com/MeNMaHomies/MagiPlant",
         live: "https://jlords32.itch.io/magiplant",
      },
      {
         title: "M365 Licence Dashboard & Report Generator",
         description:
            "A secure, standalone desktop application designed to streamline IT administrative tasks. Built to replace manual reporting processes, this tool interfaces directly with the Microsoft Graph API to fetch real-time Microsoft 365 license and user data.\n\n The application features a responsive dashboard that visualizes usage metrics and automates the generation of client-facing reports, reducing manual workload.",
         techStack: [
            "Python",
            "Plotly Dash",
            "Flask",
            "Pandas",
            "MS Graph API",
            "HTML/CSS",
            "Pywebview",
            "Fernet",
         ],
         imageUrl: DashboardApp,
      },
   ];

   return (
      <section id="projects" className="project">
         <div className="media-screen">
            <div className="flex flex-col px-4 md:p-0">
               <p className="section">Projects</p>
               <p className="text-center mt-6 mb-12">
                  A selection of personal and collaborative projects I've worked
                  on:
               </p>
               <div className="flex flex-col gap-10 justify-center">
                  {/* Project Cards go here */}
                  {projects.map((project, index) => {
                     const { title, description, techStack, imageUrl } =
                        project;

                     return (
                        <Card className="p-0" key={index}>
                           <div
                              className={`flex flex-col ${
                                 index % 2 === 0
                                    ? "md:flex-row"
                                    : "md:flex-row-reverse"
                              } gap-6`}
                           >
                              <div className="img-container flex align-center justify-center w-full md:w-1/2 bg-gray-100 dark:bg-gray-700 md:p-6">
                                 <div className="self-center">
                                    <ImageZoom
                                       zoomMargin={100}
                                       backdropClassName={cn(
                                          '[&_[data-rmiz-modal-overlay="visible"]]:bg-black/80'
                                       )}
                                    >
                                       <img
                                          src={imageUrl}
                                          alt={`${title} Image`}
                                          className="bg-transparent w-full object-contain md:rounded-2xl shadow-lg"
                                       />
                                    </ImageZoom>
                                 </div>
                              </div>
                              <div className="w-full md:w-1/2 p-6">
                                 <h3 className="text-xl font-semibold pb-6">
                                    {title}
                                 </h3>
                                 <p className="text-sm whitespace-pre-line">
                                    {description}
                                 </p>
                                 <div className="tech-stack pt-6 flex flex-wrap gap-2">
                                    {techStack.map((tech, techIndex) => (
                                       <span
                                          key={techIndex}
                                          className="text-xs bg-gray-200 dark:text-white dark:bg-gray-600 px-3 py-1 rounded-full"
                                       >
                                          {tech}
                                       </span>
                                    ))}
                                 </div>
                                 {project.src && (
                                    <a
                                       href={project.src}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className="inline-flex items-center mt-6 text-gray-400 hover:underline"
                                    >
                                       <CodeIcon className="w-6 h-6" />
                                    </a>
                                 )}
                                 {project.live && (
                                    <a
                                       href={project.live}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className={cn(
                                          "inline-flex items-center mt-6 text-gray-400 hover:underline",
                                          project.src && "ml-4"
                                       )}
                                    >
                                       <GlobeIcon className="w-6 h-6" />
                                    </a>
                                 )}
                              </div>
                           </div>
                        </Card>
                     );
                  })}
               </div>
            </div>
         </div>
      </section>
   );
};

export default Projects;
