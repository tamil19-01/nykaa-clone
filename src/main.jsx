// src/main.jsx — patch (overwrite)
import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";           // <- correct package
import App from "./App";
// Adjust this import if your store file lives elsewhere.
// Common locations: "./store" or "./app/store"
import { store } from "./store";                            // <- ensure this matches your store export
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
