import useThemeStore from "../../store/themeStore";

export default function StatCard({ title, value }) {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <div
      className={`rounded-2xl p-6 shadow-lg border transition-colors duration-300 ${
        dark
          ? "bg-slate-900 border-slate-800"
          : "bg-white border-gray-200"
      }`}
    >
      <p
        className={
          dark
            ? "text-gray-400"
            : "text-slate-600"
        }
      >
        {title}
      </p>

      <h2 className="mt-2 text-3xl font-bold text-cyan-500">
        {value}
      </h2>
    </div>
  );
}