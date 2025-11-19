import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import bcrypt from "bcryptjs"; // Install with `npm install bcryptjs`

const LoginRegisterForm = ({ onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  // Handle User Registration
  const handleRegister = () => {
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = existingUsers.some((user) => user.username === username);

    if (userExists) {
      setError("Username already exists. Choose a different one.");
      return;
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = { username, password: hashedPassword };
    localStorage.setItem("users", JSON.stringify([...existingUsers, newUser]));

    alert("Registration successful! You can now log in.");
    setIsRegistering(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  // Handle User Login
  const handleLogin = () => {
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = existingUsers.find((user) => user.username === username);

    if (user && bcrypt.compareSync(password, user.password)) {
      const authToken = "your-secure-auth-token"; // Simulated authentication token
      localStorage.setItem("authToken", authToken); // Store auth token
      localStorage.setItem("loggedInUser", username); // Store username (optional)

      // Redirect to Berry Dashboard (Separate Project)
      window.location.href = "http://localhost:3000/free/dashboard/default"; 
    } else {
      setError("Invalid username or password.");
      setPassword("");
    }
  };

  return (
    <div className="bg-white border-2 border-yellow-400 shadow-lg rounded-lg max-w-sm mx-auto p-6 text-center">
      <h2 className="text-xl font-semibold mb-4">{isRegistering ? "Register" : "Login"}</h2>
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full p-2 mb-3 border-2 border-yellow-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 mb-3 border-2 border-yellow-400 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
      />
      
      <button
        onClick={isRegistering ? handleRegister : handleLogin}
        disabled={!username || !password}
        className={`w-full p-2 rounded text-white font-semibold transition ${
          username && password
            ? "bg-yellow-400 hover:bg-yellow-500"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        {isRegistering ? "Register" : "Login"}
      </button>

      <button
        onClick={() => {
          setIsRegistering(!isRegistering);
          setError("");
        }}
        className="w-full p-2 mt-2 text-yellow-500 border border-yellow-400 rounded hover:bg-yellow-100 transition"
      >
        {isRegistering ? "Go to Login" : "Create an Account"}
      </button>

      <button
        onClick={onClose}
        className="w-full p-2 mt-2 text-gray-600 border border-gray-400 rounded hover:bg-gray-100 transition"
      >
        Close
      </button>
    </div>
  );
};

export default LoginRegisterForm;
