import { Link, useNavigate } from "react-router-dom";
import { FaBook, FaHome, FaUpload, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn) {
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="bg-library-700 text-library-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-lg font-semibold">Library Management</span>
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 hover:text-library-200">
            <FaHome /> Dashboard
          </Link>
          <Link to="/books" className="flex items-center gap-2 hover:text-library-200">
            <FaBook /> Books
          </Link>
          <Link to="/upload" className="flex items-center gap-2 hover:text-library-200">
            <FaUpload /> Upload
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 hover:text-library-200"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
