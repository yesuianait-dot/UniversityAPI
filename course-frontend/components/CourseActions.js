"use client";

import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { apiFetch } from "@/lib/api";

// UI түвшний харуулалт (товч нуух) нь backend-ийн authorizeRoles-ийг орлохгүй.
export default function CourseActions() {
  const { user } = useUser();
  const [result, setResult] = useState("");

  const canWrite = user?.role === "admin" || user?.role === "teacher";
  const isAdmin = user?.role === "admin";

  // Товч нуугдсан ч хүсэлтийг гараар илгээж, backend 403 өгч байгааг батлах туршилт.
  // Бодит өгөгдөл өөрчлөгдөхгүй: id=999999 байхгүй, POST-ийн body хоосон.
  async function probe(label, path, options) {
    try {
      await apiFetch(path, options);
      setResult(`${label}: амжилттай?`);
    } catch (e) {
      setResult(`${label}: HTTP ${e.status} — ${e.message}`);
    }
  }

  return (
    <section className="panel">
      <h2>Эрхээс хамаарсан үйлдэл</h2>
      <p className="meta">Таны эрх: {user?.role ?? "—"}</p>
      <div className="chips">
        {canWrite && <Link className="btn small" href="/dashboard">Course нэмэх</Link>}
        {isAdmin && <Link className="btn danger small" href="/dashboard">Course устгах</Link>}
        {!canWrite && <span className="meta">Таны эрхээр нэмэх/устгах товч харагдахгүй.</span>}
      </div>

      <h3>Backend-ийн хамгаалалтын туршилт</h3>
      <div className="chips">
        <button
          className="btn secondary small"
          onClick={() =>
            probe("DELETE /courses/999999", "/courses/999999", { method: "DELETE" })
          }
        >
          DELETE оролдох
        </button>
        <button
          className="btn secondary small"
          onClick={() =>
            probe("POST /courses", "/courses", { method: "POST", body: JSON.stringify({}) })
          }
        >
          POST оролдох
        </button>
      </div>
      {result && <p className="meta" role="status">{result}</p>}
      <p className="meta">
        student: 403 · teacher: DELETE 403, POST 400 · admin: DELETE 404, POST 400
        (хүсэлт backend-ийн эрхийн шалгалтаар дамжсан гэсэн үг).
      </p>
    </section>
  );
}
