import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaBook, FaEye, FaEyeSlash } from "react-icons/fa";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const response = await api.post("/users/login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      login(response.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError("Username or password is wrong");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-80">
        <div className="flex items-center justify-center gap-2 mb-6 text-amber-900">
          <FaBook size={28} />
          <h1 className="text-xl font-semibold">Library Login</h1>
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        <label className="block text-sm text-gray-600 mb-1">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-700"
          required
        />

        <label className="block text-sm text-gray-600 mb-1">Password</label>
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-amber-700"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <button className="w-full bg-amber-900 text-white py-2 rounded hover:bg-amber-800">
          Login
        </button>

        <p className="text-sm text-gray-600 mt-4 text-center">
          No account yet? <Link to="/register" className="text-amber-900 font-medium">Register</Link>
        </p>
      </form>
    </div>
  );
}