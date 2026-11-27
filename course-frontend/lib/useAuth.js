"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, getStoredUser } from "./api";

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored) {
      router.replace("/login");
      return;
    }
    setUser(stored);
    setReady(true);
  }, [router]);

  const logout = useCallback(async () => {
    clearSession();
    await fetch("/api/session", { method: "DELETE" }).catch(() => {});
    router.replace("/login");
  }, [router]);

  return { user, ready, logout };
}
