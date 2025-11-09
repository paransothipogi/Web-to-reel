import { useState } from "react";
import { FiLink2 } from "react-icons/fi";

export default function UrlInput() {
  const [url, setUrl] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setProcessing(true);
    setSuccess("");
    setError("");
    // In real app, call backend
    setTimeout(() => {
      setProcessing(false);
      if (url.length > 7) setSuccess("Draft reel is ready for editing!");
      else setError("Please enter a valid URL.");
    }, 1100);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto flex flex-col md:flex-row items-center gap-4">
      <span className="inline-flex items-center px-3 py-2 bg-blue-100 border border-blue-200 rounded-l-md text-blue-700 font-bold">
        <FiLink2 />
      </span>
      <input
        className="flex-1 p-2 pl-0 rounded-none border-y border-blue-200 focus:outline-blue-400 text-base"
        type="url"
        placeholder="Paste your link here e.g. https://example.com"
        value={url}
        onChange={e => setUrl(e.target.value)}
        required
        disabled={processing}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-700 text-white rounded-r-md font-semibold hover:bg-blue-800 disabled:opacity-70 transition"
        disabled={processing}
      >
        {processing ? "Generating..." : "Generate"}
      </button>
      {success && <span className="block text-green-600 ml-4">{success}</span>}
      {error && <span className="block text-red-600 ml-4">{error}</span>}
    </form>
  );
}
