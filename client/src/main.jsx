import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { LoadingProvider } from "./context/LoadingContext";
import { Toaster } from "react-hot-toast";
import "./index.css";        // if variables are here
import "./styles/Landing.css";  // if variables are here

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <LoadingProvider>
        <App />
        <Toaster position="top-right" />
      </LoadingProvider>
    </ThemeProvider>
  </React.StrictMode>
);