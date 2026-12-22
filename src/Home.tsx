import { useCallback, useRef, useState } from "react";
import Game from "./components/Game";
import Header from "./components/Header";
import VoxelCanvas from "./components/VoxelCanvas";
import { useScrollMotion } from "./hooks/useScrollMotion";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Story from "./sections/Story";
import Work from "./sections/Work";
import type { GameState, VoxelStage } from "./voxels/stage";

const BEST_KEY = "snakeBest";

const Home = () => {
   const stageRef = useRef<VoxelStage>(null);
   const [canPlay, setCanPlay] = useState(false);
   const [isPlaying, setIsPlaying] = useState(false);
   const [game, setGame] = useState<GameState>({ score: 0, isOver: false });
   const [best, setBest] = useState(() => Number(localStorage.getItem(BEST_KEY)) || 0);

   useScrollMotion();

   const showReady = useCallback(() => setCanPlay(true), []);

   const followGame = useCallback((state: GameState) => {
      setGame(state);
      setBest((current) => {
         const next = Math.max(current, state.score);
         localStorage.setItem(BEST_KEY, String(next));
         return next;
      });
   }, []);

   const play = useCallback(() => {
      window.scrollTo({ top: 0 });
      stageRef.current?.play();
      setIsPlaying(true);
   }, []);

   const close = useCallback(() => {
      stageRef.current?.stop();
      setIsPlaying(false);
   }, []);

   return (
      <>
         <VoxelCanvas stageRef={stageRef} onGameChange={followGame} onReady={showReady} />
         {!isPlaying && <Header />}
         <main inert={isPlaying}>
            <Hero isPlaying={isPlaying} canPlay={canPlay} onPlay={play} />
            <Projects />
            <Story />
            <Work />
            <Contact />
         </main>
         {isPlaying && (
            <Game stageRef={stageRef} game={game} best={best} onClose={close} onRestart={play} />
         )}
      </>
   );
};

export default Home;
