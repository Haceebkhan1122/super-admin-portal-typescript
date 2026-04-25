import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.tsx";
import "./styles/index.css";
import { AuthProvider } from "./context/AuthContext.tsx";

createRoot(document.getElementById("root")!).render(
    <AuthProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>
   </AuthProvider>
);
