"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { apiFetchCached } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";

// Оюутан сонгосон үед л татагдана
const StudentDetails = dynamic(() => import("@/components/StudentDetails"), {
  loading: () => <p className="meta">Дэлгэрэнгүй ачаалж байна...</p>
});

export default function StudentsPage() {
  const { ready, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (!ready) return;
    apiFetchCached("/students")
      .then(setStudents)
      .catch(e => (e.status === 401 ? logout() : setError(e.message)))
      .finally(() => setLoading(false));
  }, [ready, logout]);

  const filtered = useMemo(() => {
    const k = keyword.toLowerCase();
    return students.filter(s =>
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(k)
    );
  }, [students, keyword]);

  if (!ready) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <h1>Students</h1>
      {loading && <p className="meta">Мэдээлэл ачаалж байна...</p>}
      {error && <div className="alert error" role="alert">Мэдээлэл авахад алдаа гарлаа: {error}</div>}

      {!loading && !error && (
        <>
          <div className="search-row">
            <input
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              placeholder="Оюутны нэр..."
            />
            <button className="btn secondary" onClick={() => setKeyword("")}>Цэвэрлэх</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>ID</th><th>Нэр</th><th>Имэйл</th><th /></tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.firstName} {s.lastName}</td>
                    <td>{s.email}</td>
                    <td className="actions">
                      <button className="btn secondary small" onClick={() => setSelectedId(s.id)}>
                        Дэлгэрэнгүй
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <p className="empty">Оюутан олдсонгүй.</p>}
          {selectedId && <StudentDetails id={selectedId} />}
        </>
      )}
    </main>
  );
}
