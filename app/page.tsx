"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/authcontext";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    } else {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, loading, router]);

  return (
    <div className="center" style={{ marginTop: "3rem" }}>
      <div className="spinner" />
    </div>
  );
}
