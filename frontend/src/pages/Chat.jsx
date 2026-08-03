import ChatSidebar from "../components/chat/ChatSidebar";
import ChatWindow from "../components/chat/ChatWindow";
import useThemeStore from "../store/themeStore";

export default function Chat() {
  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  return (
    <div
      className={`flex h-[calc(100vh-64px)] transition-colors duration-300 ${
        dark ? "bg-slate-950" : "bg-gray-100"
      }`}
    >
      <ChatSidebar />
      <ChatWindow />
    </div>
  );
}