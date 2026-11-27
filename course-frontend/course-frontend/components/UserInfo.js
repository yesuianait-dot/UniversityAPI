"use client";

import { useUser } from "@/context/UserContext";

export default function UserInfo() {
  const { user, ready, logout } = useUser();

  if (!ready) return <span className="meta">...</span>;
  if (!user) return <span className="meta">Нэвтрээгүй байна</span>;

  return (
    <div className="who">
      <span>{user.username}</span>
      <span className={`badge ${user.role}`}>{user.role}</span>
      <button className="btn secondary small" onClick={logout}>Гарах</button>
    </div>
  );
}
