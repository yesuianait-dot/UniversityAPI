"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

// Хуудас хамгаалах hook: Context-ийн user-ээс хамаарна.
// ready = хэрэглэгч сэргээгдсэн ба нэвтэрсэн.
export function useAuth() {
  const router = useRouter();
  const { user, ready, logout } = useUser();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  return { user, ready: ready && !!user, logout };
}
