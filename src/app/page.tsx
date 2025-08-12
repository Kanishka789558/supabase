"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";


export default function HomePage() {
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  if (loading) {
    return <p>Loading...</p>;
  }

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Logged in successfully!");
    }
  };

  // Logout handler
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // If logged in, show dashboard
  if (user) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Welcome, {user.email}</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // If not logged in, show login form
  return (
    <div style={{ padding: "20px" }}>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
        />
        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}
