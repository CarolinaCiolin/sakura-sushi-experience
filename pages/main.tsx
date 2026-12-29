import { createRoot } from "react-dom/client";
import { Index } from "../src/routes/index";
import "../src/styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing root element");
createRoot(root).render(<Index />);
