"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";

export default function CourseDetailPage() {
  const { id } = useParams();
  const { ready, logout } = useAuth();

  const [course, setCourse] = useState(null);
  const [teacher, setTeacher] = useState(null);
  const [room, setRoom] = useState(null);
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;

    async function load() {
      try {
        const c = await apiFetch(`/courses/${id}`);
        setCourse(c);

        // Холбоосын endpoint-ууд: байхгүй бол 404 буцаана, тэгвэл хоосон үлдээнэ
        const [t, r, d] = await Promise.allSettled([
          apiFetch(`/courses/${id}/teacher`),
          apiFetch(`/courses/${id}/room`),
          apiFetch(`/courses/${id}/department`)
        ]);
        if (t.status === "fulfilled") setTeacher(t.value);
        if (r.status === "fulfilled") setRoom(r.value);
        if (d.status === "fulfilled") setDepartment(d.value);
      } catch (e) {
        if (e.status === 401) return logout();
        setError(e.status === 404 ? "Хичээл олдсонгүй." : e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [ready, id, logout]);

  if (!ready || loading) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <p><Link href="/dashboard">Хичээлүүд рүү буцах</Link></p>

      {error && <div className="alert error" role="alert">{error}</div>}

      {course && (
        <>
          <h1>{course.name}</h1>
          <p className="lead"><span className="code">{course.code}</span></p>

          <div className="panel">
            <dl className="detail">
              <dt>Кредит</dt>
              <dd>{course.credits}</dd>
              <dt>Тэнхим</dt>
              <dd>{department ? `${department.name} (${department.code})` : "—"}</dd>
              <dt>Багш</dt>
              <dd>{teacher ? `${teacher.firstName} ${teacher.lastName}` : "—"}</dd>
              <dt>Багшийн имэйл</dt>
              <dd>{teacher ? teacher.email : "—"}</dd>
              <dt>Өрөө</dt>
              <dd>{room ? `${room.code}, ${room.building}-р барилга, ${room.capacity} суудал` : "—"}</dd>
            </dl>
          </div>
        </>
      )}
    </main>
  );
}
