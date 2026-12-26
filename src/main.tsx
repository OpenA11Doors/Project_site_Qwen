import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import App2 from "./App2.tsx";

const url = new URL(window.location.href);
// Старые ссылки на первый тур используют #v1 вместо параметра variant.
if (url.hash === "#v1") {
  url.searchParams.set("variant", "v1");
  url.hash = "";
  window.history.replaceState(window.history.state, "", url);
}

const Tour = url.searchParams.get("variant") === "v1" ? App : App2;

ReactDOM.createRoot(document.getElementById("root")!).render(<Tour />);
