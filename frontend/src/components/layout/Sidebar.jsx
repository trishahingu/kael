import { NavLink } from "react-router-dom";
import {
  FaComments,
  FaBrain,
  FaFileAlt,
  FaCog,
  FaHome,
} from "react-icons/fa";

import useThemeStore from "../../store/themeStore";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { name: "Chat", path: "/chat", icon: <FaComments /> },
  { name: "Memory", path: "/memory", icon: <FaBrain /> },
  { name: "Documents", path: "/documents", icon: <FaFileAlt /> },
  { name: "Settings", path: "/settings", icon: <FaCog /> },
];

export default function Sidebar() {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <aside
      className={`w-64 h-screen p-5 border-r transition-colors duration-300 ${
        dark
          ? "bg-slate-900 text-white border-slate-800"
          : "bg-white text-slate-800 border-gray-200"
      }`}
    >
      {/* Logo */}
      <h1 className="text-3xl font-bold text-cyan-500 mb-10">
        KAEL
      </h1>

      {/* Navigation */}
      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-cyan-500 text-white"
                  : dark
                  ? "text-gray-300 hover:bg-slate-800 hover:text-white"
                  : "text-slate-700 hover:bg-gray-100 hover:text-slate-950"
              }`
            }
          >
            <span className="text-lg">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}