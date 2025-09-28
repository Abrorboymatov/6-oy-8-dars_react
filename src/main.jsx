import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import UserContextProvider from "./user-provider.jsx";
import TodoContextProvider from "./todo-provider.jsx";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <TodoContextProvider>
        <App />
      </TodoContextProvider>
    </UserContextProvider>
  </StrictMode>
);
