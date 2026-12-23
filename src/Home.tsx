import Award from "./components/Award";
import Header from "./components/Header";
import { useReveal } from "./hooks/useReveal";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Speed from "./sections/Speed";
import Story from "./sections/Story";

const Home = () => {
   useReveal();

   return (
      <>
         <Header />
         <main id="content">
            <Hero />
            <Services />
            <Projects />
            <Award />
            <Process />
            <Speed />
            <Experience />
            <Story />
            <Contact />
         </main>
      </>
   );
};

export default Home;
