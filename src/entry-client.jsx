import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Layout from "./components/Layout";
import { match } from "./routes";
import "./styles/index.css";

const root = document.getElementById("root");
const route = match(window.location.pathname);
const app = <StrictMode><Layout path={route.path}>{route.render()}</Layout></StrictMode>;

// Production pages arrive already rendered. `vite dev` serves an empty shell.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
