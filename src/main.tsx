import React from "react";
import ReactDOM from "react-dom/client";
import "react-toastify/dist/ReactToastify.css";
import AppRoot from "./app/AppRoot";
import "./assets/style/global.scss";
import "./assets/style/reset.scss";

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <React.StrictMode>
    <AppRoot />
  </React.StrictMode>
);
