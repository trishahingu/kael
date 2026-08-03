import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import useThemeStore from "../../store/themeStore";

export default function Navbar() {
  const navigate = useNavigate();

  const { logout } = useAuthStore();
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header
      className={`h-16 border-b flex items-center justify-between px-6 transition-colors duration-300 ${
        dark
          ? "bg-slate-900 border-slate-700"
          : "bg-white border-gray-200"
      }`}
    >
      {/* App Title */}
      <h2
        className={`text-xl font-semibold ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        KAEL AI Assistant
      </h2>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <span
          className={
            dark
              ? "text-gray-300"
              : "text-slate-700"
          }
        >
          Welcome 👋
        </span>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}