// src/AppLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className="app-container">
      {/* <header>Aquí podrías poner un logo o nav si quisieras</header> */}
      <main>
        {/* Outlet renderizará HomePage, ResultsPage, etc. */}
        <Outlet />
      </main>
      {/* <footer>Aquí podría ir un footer</footer> */}
    </div>
  );
}

export default AppLayout;
