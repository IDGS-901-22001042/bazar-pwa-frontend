// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Importa los estilos globales (los crearemos en el Paso 4)
import "./index.css";

// 1. Importa las páginas que vamos a crear
import HomePage from "./pages/HomePage";
import ResultsPage from "./pages/ResultsPage";
import DetailPage from "./pages/DetailPage";
import SalesPage from "./pages/SalesPage";
// (Opcional) Un componente base para el layout
import AppLayout from "./AppLayout";

// 2. Define tus rutas según los requisitos del examen
const router = createBrowserRouter([
  {
    // Usamos un layout base para todas las páginas
    element: <AppLayout />,
    children: [
      {
        path: "/", // Ruta: /
        element: <HomePage />,
      },
      {
        path: "/items", // Ruta: /items?search=...
        element: <ResultsPage />,
      },
      {
        path: "/item/:id", // Ruta: /item/:id
        element: <DetailPage />,
      },
      {
        path: "/sales", // Ruta: /sales
        element: <SalesPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 3. Usa el RouterProvider */}
    <RouterProvider router={router} />
  </React.StrictMode>
);
