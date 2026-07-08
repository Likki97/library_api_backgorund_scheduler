import { useState } from "react";
import { FaUpload, FaPlay } from "react-icons/fa";
import api from "../api";

const REQUIRED_COLUMNS = "title, author, isbn, published_year, total_copies";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);

  async function handleUpload(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    try {
      const response = await api.post("/uploads/excel", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(response.data.message);
      setFile(null);
      setFileKey((key) => key + 1);
    } catch (err) {
      setError(err.response?.data?.detail || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleProcessNow() {
    setMessage("");
    setError("");
    setProcessing(true);

    try {
      const response = await api.post("/uploads/process-now");
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.detail || "Processing failed");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-library-800 mb-6">Upload Books</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-lg font-medium text-library-800 mb-2">Required Columns</h2>
        <p className="text-library-600 text-sm mb-1">
          Your Excel file must have these column headers in this exact order:
        </p>
        <code className="block bg-library-100 text-library-800 rounded-md px-3 py-2 text-sm">
          {REQUIRED_COLUMNS}
        </code>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-md p-3 mb-4 text-sm">
          {error}
        </div>
      )}
      {message && (
        <div className="bg-green-50 text-green-700 border border-green-200 rounded-md p-3 mb-4 text-sm">
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-library-700 mb-1">
              Excel File (.xlsx or .xls)
            </label>
            <input
              key={fileKey}
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => setFile(e.target.files[0])}
              className="block w-full text-sm text-library-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-library-100 file:text-library-700 hover:file:bg-library-200"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={uploading}
              className="flex items-center gap-2 bg-library-600 text-white px-4 py-2 rounded-md hover:bg-library-700 disabled:opacity-50"
            >
              <FaUpload /> {uploading ? "Uploading..." : "Upload File"}
            </button>

            <button
              type="button"
              onClick={handleProcessNow}
              disabled={processing}
              className="flex items-center gap-2 bg-library-700 text-white px-4 py-2 rounded-md hover:bg-library-800 disabled:opacity-50"
            >
              <FaPlay /> {processing ? "Processing..." : "Process Now"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
