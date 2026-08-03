export default function MessageBubble({ sender, message }) {
  const assistant = sender === "assistant";

  return (
    <div
      className={`flex ${
        assistant ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-xl rounded-2xl px-5 py-3 ${
          assistant
            ? "bg-slate-800 text-white"
            : "bg-cyan-600 text-white"
        }`}
      >
        {message}
      </div>
    </div>
  );
}