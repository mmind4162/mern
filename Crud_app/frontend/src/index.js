// index.js - React Entry Point
// This file mounts the React app into the HTML page (public/index.html).

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
