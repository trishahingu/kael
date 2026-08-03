import { useRef, useState } from "react";
import {
  FiUploadCloud,
  FiFileText,
  FiTrash2,
  FiSearch,
  FiFile,
} from "react-icons/fi";

export default function Documents() {
  const fileInputRef = useRef(null);

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);

    // Temporary frontend preview.
    // We will connect this to FastAPI next.
    const newDocument = {
      id: Date.now(),
      name: file.name,
      type: file.type || "Unknown",
      size: formatFileSize(file.size),
      status: "Ready",
    };

    setDocuments((current) => [newDocument, ...current]);

    setUploading(false);

    // Allows selecting the same file again.
    event.target.value = "";
  };

  const handleDelete = (id) => {
    setDocuments((current) =>
      current.filter((document) => document.id !== id)
    );
  };

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-full bg-slate-950 p-8 text-white">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Documents
        </h1>

        <p className="mt-2 text-gray-400">
          Upload and manage documents that KAEL can understand.
        </p>
      </div>

      {/* Upload Area */}
      <div
        onClick={handleChooseFile}
        className="mb-8 cursor-pointer rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900 p-10 text-center transition hover:border-cyan-500"
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          accept=".pdf,.txt,.doc,.docx"
        />

        <FiUploadCloud className="mx-auto mb-4 text-5xl text-cyan-400" />

        <h2 className="text-xl font-semibold">
          Upload a document
        </h2>

        <p className="mt-2 text-gray-400">
          PDF, TXT, DOC or DOCX
        </p>

        <button
          type="button"
          className="mt-5 rounded-lg bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-600"
        >
          {uploading ? "Uploading..." : "Choose File"}
        </button>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">

        <StatCard
          title="Total Documents"
          value={documents.length}
        />

        <StatCard
          title="Ready"
          value={
            documents.filter(
              (document) => document.status === "Ready"
            ).length
          }
        />

        <StatCard
          title="Processing"
          value={
            documents.filter(
              (document) => document.status === "Processing"
            ).length
          }
        />

      </div>

      {/* Documents Section */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <h2 className="text-xl font-semibold">
            Your Documents
          </h2>

          {/* Search */}
          <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800 px-4">

            <FiSearch className="text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search documents..."
              className="w-64 bg-transparent px-3 py-2 text-white outline-none"
            />

          </div>
        </div>

        {/* Empty State */}
        {filteredDocuments.length === 0 ? (

          <div className="py-14 text-center">

            <FiFileText className="mx-auto mb-4 text-5xl text-gray-600" />

            <h3 className="font-semibold">
              No documents found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Upload your first document to start building
              your KAEL knowledge base.
            </p>

          </div>

        ) : (

          <div className="space-y-3">

            {filteredDocuments.map((document) => (

              <div
                key={document.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-5"
              >

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-cyan-500/10 p-3">
                    <FiFile className="text-2xl text-cyan-400" />
                  </div>

                  <div>

                    <p className="font-medium">
                      {document.name}
                    </p>

                    <div className="mt-1 flex gap-3 text-sm text-gray-400">

                      <span>
                        {document.size}
                      </span>

                      <span>•</span>

                      <span className="text-green-400">
                        {document.status}
                      </span>

                    </div>

                  </div>
                </div>

                <button
                  onClick={() =>
                    handleDelete(document.id)
                  }
                  className="rounded-lg p-3 text-red-400 transition hover:bg-red-500/10"
                  title="Delete document"
                >
                  <FiTrash2 />
                </button>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-cyan-400">
        {value}
      </p>

    </div>
  );
}

function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(
    Math.log(bytes) / Math.log(1024)
  );

  return `${(bytes / 1024 ** index).toFixed(1)} ${
    units[index]
  }`;
}