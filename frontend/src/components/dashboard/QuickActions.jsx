import { Link } from "react-router-dom";
import useThemeStore from "../../store/themeStore";

export default function QuickActions() {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <div
      className={`rounded-2xl border p-6 transition-colors duration-300 ${
        dark
          ? "bg-slate-900 border-slate-800"
          : "bg-white border-gray-200"
      }`}
    >
      <h2
        className={`mb-5 text-xl font-semibold ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        Quick Actions
      </h2>

      <div className="flex flex-wrap gap-4">

        {/* New Chat */}
        <Link
          to="/chat"
          className="rounded-lg bg-cyan-500 px-5 py-3 font-medium text-white transition hover:bg-cyan-600"
        >
          New Chat
        </Link>

        {/* Upload Document */}
        <Link
          to="/documents"
          className={`rounded-lg px-5 py-3 font-medium transition ${
            dark
              ? "bg-slate-700 text-white hover:bg-slate-600"
              : "bg-gray-200 text-slate-800 hover:bg-gray-300"
          }`}
        >
          Upload Document
        </Link>

        {/* Manage Memory */}
        <Link
          to="/memory"
          className={`rounded-lg px-5 py-3 font-medium transition ${
            dark
              ? "bg-slate-700 text-white hover:bg-slate-600"
              : "bg-gray-200 text-slate-800 hover:bg-gray-300"
          }`}
        >
          Manage Memory
        </Link>

      </div>
    </div>
  );
}