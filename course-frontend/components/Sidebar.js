"use client";

import Link from "next/link";
import NavLinks from "./NavLinks";
import { useUser } from "@/context/UserContext";

const MAIN_LINKS = [
  ["/dashboard", "Dashboard"],
  ["/students", "Students"],
  ["/courses", "Courses"],
  ["/reports", "Reports"]
];

const LAB_LINKS = [
  ["/courses-client", "CSR"],
  ["/courses-server", "SSR"],
  ["/about-courses", "SSG"],
  ["/cache-demo", "Caching"],
  ["/perf-a", "Туршилт A (өмнө)"],
  ["/perf-b", "Туршилт B (дараа)"]
];

export default function Sidebar() {
  const { user, ready, logout } = useUser();

  return (
    <aside className="sidebar">
      <Link href="/dashboard" className="brand">
        <span className="brand-logo">U</span>
        <span>
          <strong>University</strong>
          <small>Management System</small>
        </span>
      </Link>

      <p className="nav-title">Үндсэн цэс</p>
      <NavLinks links={MAIN_LINKS} label="Үндсэн цэс" />

      <p className="nav-title">Rendering туршилт</p>
      <NavLinks links={LAB_LINKS} label="Туршилтын цэс" />

      <div className="sidebar-foot">
        {ready && user ? (
          <>
            <div className="user-chip">
              <span className="avatar">{user.username.slice(0, 1).toUpperCase()}</span>
              <span>
                <strong>{user.username}</strong>
                <small>{user.role}</small>
              </span>
            </div>
            <button className="logout" onClick={logout}>↪ Гарах</button>
          </>
        ) : (
          <span className="meta-light">{ready ? "Нэвтрээгүй байна" : "..."}</span>
        )}
      </div>
    </aside>
  );
}
