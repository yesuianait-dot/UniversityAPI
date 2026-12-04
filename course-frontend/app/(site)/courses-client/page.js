"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

export default function CoursesClientPage() {
  const router = useRouter();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadedAt, setLoadedAt] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch("/courses");
        setCourses(data);
        setLoadedAt(new Date().toLocaleTimeString("mn-MN"));
      } catch (e) {
        if (e.status === 401) {
          router.replace("/login");
          return;
        }
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [router]);

  return (
    <main>
      <h1>Course жагсаалт — CSR</h1>
      <p className="lead">
        Өгөгдлийг хөтөч дээр JavaScript ажиллах үед useEffect-ээр татна.
        Эхний HTML-д жагсаалт байхгүй, зөвхөн &quot;ачаалж байна&quot; харагдана.
      </p>

      {loading && <p className="meta">Ачаалж байна...</p>}
      {error && <div className="alert error" role="alert">{error}</div>}

      {!loading && !error && (
        <>
          <ul>
            {courses.map(c => (
              <li key={c.id}>{c.code} {c.name}</li>
            ))}
          </ul>
          <p className="meta">Хөтөч дээр татсан цаг: {loadedAt}</p>
        </>
      )}
    </main>
  );
}
