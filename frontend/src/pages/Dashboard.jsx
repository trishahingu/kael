import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatCard from "../components/dashboard/StatCard";
import QuickActions from "../components/dashboard/QuickActions";

import useThemeStore from "../store/themeStore";

export default function Dashboard() {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <div
      className={`min-h-full space-y-8 transition-colors duration-300 ${
        dark ? "text-white" : "text-slate-900"
      }`}
    >
      <WelcomeCard />

      <div className="grid gap-6 md:grid-cols-3">
        <StatCard title="Chats" value="0" />
        <StatCard title="Memories" value="0" />
        <StatCard title="Documents" value="0" />
      </div>

      <QuickActions />
    </div>
  );
}