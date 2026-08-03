import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import useThemeStore from "../store/themeStore";

export default function MainLayout() {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <div
      className={`flex h-screen transition-colors duration-300 ${
        dark
          ? "bg-slate-950"
          : "bg-gray-100"
      }`}
    >
      <Sidebar />

      <div className="flex flex-col flex-1">

        <Navbar />

        <main
          className={`flex-1 overflow-auto p-6 transition-colors duration-300 ${
            dark
              ? "text-white"
              : "text-slate-900"
          }`}
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
}