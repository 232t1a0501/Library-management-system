import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import BookProvider from "./context/BookContext";
import SettingsProvider from "./context/SettingsContext";
import AuthProvider from "./context/AuthContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <AuthProvider>
      <BookProvider>
        <SettingsProvider>
          <App />
        </SettingsProvider>
      </BookProvider>
    </AuthProvider>
  </React.StrictMode>
);