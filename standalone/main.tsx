import { createRoot } from "react-dom/client";
import "./app.css";
import { Route } from "../src/routes/index";

const Component = Route.options.component;
const rootElement = document.getElementById("root");

if (!Component) {
  throw new Error("The simulation route does not define a component.");
}

if (!rootElement) {
  throw new Error("The root element was not found.");
}

createRoot(rootElement).render(<Component />);
