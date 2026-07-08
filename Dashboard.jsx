import { useEffect, useState } from "react";
import { FaBook, FaClock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import api from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    pending: 0,
    processed: 0,
    failed: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [booksRes, statusRes] = await Promise.all([
          api.get("/books"),
          api.get("/uploads/status"),
        ]);
        setStats({
          totalBooks: booksRes.data.length,
          pending: statusRes.data.pending,
          processed: statusRes.data.processed,
          failed: statusRes.data.failed,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const cards = [
    { label: "Total Books", value: stats.totalBooks, icon: FaBook, color: "bg-library-600" },
    { label: "Pending Uploads", value: stats.pending, icon: FaClock, color: "bg-amber-600" },
    { label: "Processed Uploads", value: stats.processed, icon: FaCheckCircle, color: "bg-green-700" },
    { label: "Failed Uploads", value: stats.failed, icon: FaTimesCircle, color: "bg-red-700" },
  ];

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-library-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-library-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4"
          >
            <div className={`${card.color} text-white p-3 rounded-lg`}>
              <card.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-library-600">{card.label}</p>
              <p className="text-2xl font-semibold text-library-800">{card.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
