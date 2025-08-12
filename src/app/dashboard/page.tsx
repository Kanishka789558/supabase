"use client"; // <-- Must be the first line

import { useAuth } from "@/components/context/AuthProvider";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Please log in</p>;

  return <p>Welcome, {user.email}</p>;
}
