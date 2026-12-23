import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fontsource-variable/inter-tight";
import "./index.css";
import CaseStudy from "./CaseStudy";
import Home from "./Home";
import NotFound from "./NotFound";
import Root from "./Root";

const router = createBrowserRouter([
   {
      Component: Root,
      children: [
         { path: "/", Component: Home },
         { path: "/work/:id", Component: CaseStudy },
         { path: "*", Component: NotFound },
      ],
   },
]);

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <RouterProvider router={router} />
   </StrictMode>,
);
