import { createRoot } from "react-dom/client";
import "./app.css";
import { Route } from "../src/routes/index";

const App = Route.options.component;
const rootElement = document.getElementById("root");

if (!App) {
  throw new Error("Missing route component");
}

if (!rootElement) {
  throw new Error("Missing #root element");
}

createRoot(rootElement).render(<App />);
