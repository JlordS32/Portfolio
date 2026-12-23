import Header from "./components/Header";
import { useReveal } from "./hooks/useReveal";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Speed from "./sections/Speed";
import Statement from "./sections/Statement";
import Story from "./sections/Story";

const Home = () => {
   useReveal();

   return (
      <>
         <Header />
         <main>
            <Hero />
            <Statement />
            <Projects />
            <Speed />
            <Services />
            <Experience />
            <Story />
            <Contact />
         </main>
      </>
   );
};

export default Home;
