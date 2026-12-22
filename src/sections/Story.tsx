import { STORY } from "../data/story";

const Story = () => (
   <section id="about" className="story">
      <h2 className="visually-hidden">My story</h2>
      {STORY.map(({ title, text }) => (
         <div key={title} className="beat" data-shape data-scroll>
            <div className="beat-copy" data-reveal>
               <h3>{title}</h3>
               <p>{text}</p>
            </div>
         </div>
      ))}
   </section>
);

export default Story;
