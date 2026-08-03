import { useState } from "react";
import useChatStore from "../../store/chatStore";

export default function ChatInput() {
  const [text, setText] = useState("");

  const { send, loading } = useChatStore();

  const handleSend = async () => {
    if (!text.trim()) return;

    const message = text;
    setText("");

    await send(message);
  };

  return (
    <div className="border-t border-slate-800 p-5">
      <div className="flex gap-3">

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Ask KAEL anything..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white"
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="rounded-lg bg-cyan-500 px-6 text-white hover:bg-cyan-600 disabled:opacity-50"
        >
          {loading ? "..." : "Send"}
        </button>

      </div>
    </div>
  );
}