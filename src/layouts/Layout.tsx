// src/layouts/Layout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Contenedor principal */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        {/* Área de contenido */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header global */}
          <Header />

          {/* Contenido de cada página */}
          <div className="mt-4">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
