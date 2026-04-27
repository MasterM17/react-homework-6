import React from "react";
import { Nav } from "./components/nav";
import { Outlet } from "react-router-dom";

export function App() {
  return (
    <div id="app">
      <nav>
        <Nav></Nav>
      </nav>
      <main>
        <Outlet></Outlet>
      </main>
    </div>
  );
}
