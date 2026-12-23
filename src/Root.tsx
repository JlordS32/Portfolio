import { Outlet } from "react-router-dom";
import { useScrollMemory } from "./hooks/useScrollMemory";

const Root = () => {
   useScrollMemory();
   return <Outlet />;
};

export default Root;
