import { useEffect, useState } from "react";
import {
  getMemories,
  addMemory,
  deleteMemory,
} from "../services/memoryService";

export default function Memory() {
  const [memories, setMemories] = useState([]);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const loadMemories = async () => {
    try {
      const data = await getMemories();
      setMemories(data);
    } catch (error) {
      console.error("Failed to load memories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMemories();
  }, []);

  const handleAdd = async () => {
    if (!content.trim()) return;

    try {
      setAdding(true);

      await addMemory({
        content: content.trim(),
        category,
        importance: 5,
        tags: [],
      });

      setContent("");
      setCategory("General");

      await loadMemories();
    } catch (error) {
      console.error("Failed to add memory:", error);
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMemory(id);
      await loadMemories();
    } catch (error) {
      console.error("Failed to delete memory:", error);
    }
  };

  return (
    <div className="min-h-full bg-slate-950 p-8 text-white">

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          🧠 Memory
        </h1>

        <p className="mt-2 text-gray-400">
          Manage information KAEL remembers about you.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <p className="text-gray-400">Total Memories</p>

        <p className="mt-2 text-3xl font-bold text-cyan-400">
          {memories.length}
        </p>
      </div>

      {/* Add Memory */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Add Memory
        </h2>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Example: I prefer Python for AI projects."
          className="min-h-28 w-full resize-none rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-500"
        />

        <div className="mt-4 flex gap-3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3"
          >
            <option value="General">General</option>
            <option value="Preference">Preference</option>
            <option value="Personal">Personal</option>
            <option value="Project">Project</option>
            <option value="Goal">Goal</option>
          </select>

          <button
            onClick={handleAdd}
            disabled={adding || !content.trim()}
            className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-600 disabled:opacity-50"
          >
            {adding ? "Saving..." : "+ Add Memory"}
          </button>

        </div>
      </div>

      {/* Memory List */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">
          Your Memories
        </h2>

        {loading ? (
          <p className="text-gray-400">Loading memories...</p>
        ) : memories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
            <div className="mb-3 text-4xl">🧠</div>

            <p className="font-semibold">
              No memories yet
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Add something you want KAEL to remember.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {memories.map((memory) => (
              <div
                key={memory.id}
                className="flex items-start justify-between rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <div>
                  <p className="text-white">
                    {memory.content}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400">
                      {memory.category}
                    </span>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-gray-400">
                      Importance: {memory.importance}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(memory.id)}
                  className="rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}