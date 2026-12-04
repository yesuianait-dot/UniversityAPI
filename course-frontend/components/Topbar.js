"use client";

import { useUser } from "@/context/UserContext";

export default function Topbar() {
  const { user, ready } = useUser();

  return (
    <div className="topbar">
      <span className="topbar-sub">University Management System</span>
      {ready && user && (
        <div className="topbar-user">
          <span className="avatar">{user.username.slice(0, 1).toUpperCase()}</span>
          <span>
            <strong>{user.username}</strong>
            <small>{user.role}</small>
          </span>
        </div>
      )}
    </div>
  );
}
