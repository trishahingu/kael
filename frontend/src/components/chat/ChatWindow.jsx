import useChatStore from "../../store/chatStore";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const { messages, loading } = useChatStore();

  return (
    <div className="flex flex-1 flex-col">

      <div className="flex-1 overflow-y-auto p-6 space-y-5">

        {messages.length === 0 && (
          <MessageBubble
            sender="assistant"
            message="Hello 👋 I'm KAEL. How can I help you today?"
          />
        )}

        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            sender={msg.sender}
            message={msg.message}
          />
        ))}

        {loading && (
          <MessageBubble
            sender="assistant"
            message="Thinking..."
          />
        )}

      </div>

      <ChatInput />

    </div>
  );
}