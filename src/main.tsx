import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import App2 from "./App2.tsx";

// Проверяем URL hash для выбора варианта сайта
const isV2 = window.location.hash === '#v2';

ReactDOM.createRoot(document.getElementById("root")!).render(
  isV2 ? <App2 /> : <App />
);
