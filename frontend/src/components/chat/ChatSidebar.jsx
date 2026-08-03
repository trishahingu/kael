import { useEffect } from "react";
import useChatStore from "../../store/chatStore";
import useThemeStore from "../../store/themeStore";

export default function ChatSidebar() {
  const {
    sessions,
    loadSessions,
    newChat,
    openSession,
    currentSessionId,
  } = useChatStore();

  const { theme } = useThemeStore();

  const dark = theme === "Dark";

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  return (
    <div
      className={`w-72 border-r p-4 transition-colors duration-300 ${
        dark
          ? "bg-slate-900 border-slate-800"
          : "bg-white border-gray-200"
      }`}
    >
      {/* New Chat */}
      <button
        onClick={newChat}
        className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600"
      >
        + New Chat
      </button>

      {/* Recent Chats */}
      <div className="mt-6">
        <h3
          className={`mb-3 text-sm ${
            dark ? "text-gray-400" : "text-slate-500"
          }`}
        >
          Recent Chats
        </h3>

        <div className="space-y-2">
          {sessions.length === 0 && (
            <p
              className={`text-sm ${
                dark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              No chats yet
            </p>
          )}

          {sessions.map((session) => {
            const active = currentSessionId === session.id;

            return (
              <button
                key={session.id}
                type="button"
                onClick={() => openSession(session.id)}
                className={`w-full rounded-lg p-3 text-left transition ${
                  active
                    ? "bg-cyan-500 text-white"
                    : dark
                    ? "bg-slate-800 text-white hover:bg-slate-700"
                    : "bg-gray-100 text-slate-800 hover:bg-gray-200"
                }`}
              >
                <span className="block truncate font-medium">
                  {session.title?.trim() || `Chat #${session.id}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}