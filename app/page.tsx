"use client";

import { useAuth } from "@/contexts/AuthContext";
import CallInterface from "@/components/CallInterface";

export default function HomePage() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  // Show the interface even if not signed in (with sign in button in header)
  return <CallInterface />;
}
