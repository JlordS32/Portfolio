import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fontsource-variable/archivo/standard.css";
import "./index.css";
import Home from "./Home";
import NotFound from "./NotFound";

const router = createBrowserRouter([
   { path: "/", Component: Home },
   { path: "*", Component: NotFound },
]);

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <RouterProvider router={router} />
   </StrictMode>,
);
