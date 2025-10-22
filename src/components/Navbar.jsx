import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth/login"); 
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="bg-blue-500 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">
        <Link to="/">ToyTopia</Link>
      </div>

      <div className="flex items-center space-x-4">
        <Link to="/">Home</Link>

        {user ? (
          <div className="flex items-center space-x-3 bg-blue-600 px-3 py-1 rounded-lg">
            <FaUserCircle size={22} />
            <span className="font-medium">
              {user.displayName || user.email?.split("@")[0] || "User"}
            </span>
            <button
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/auth/login"
            className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
