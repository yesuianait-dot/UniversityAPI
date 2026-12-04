"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, getStoredUser } from "@/lib/api";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  // localStorage-аас сэргээж дууссан эсэх (SSR үед user үргэлж null тул ялгах хэрэгтэй)
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(getStoredUser());
    setReady(true);
  }, []);

  const logout = useCallback(async () => {
    clearSession();
    setUser(null);
    await fetch("/api/session", { method: "DELETE" }).catch(() => {});
    router.replace("/login");
  }, [router]);

  // JWT, password-ыг Context-д хадгалахгүй: зөвхөн id, username, role
  return (
    <UserContext.Provider value={{ user, setUser, ready, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}
