"use client";

import { useEffect, useState } from "react";
import { apiFetchCached } from "@/lib/api";

// Ховор ашиглагддаг тайлан: нээгдэх үед л бодит тоог API-аас авна.
export default function Report() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([
      apiFetchCached("/courses"),
      apiFetchCached("/students"),
      apiFetchCached("/teachers"),
      apiFetchCached("/departments"),
      apiFetchCached("/rooms")
    ])
      .then(([c, s, t, d, r]) => {
        if (!alive) return;
        setStats({
          courses: c.length,
          students: s.length,
          teachers: t.length,
          departments: d.length,
          rooms: r.length,
          credits: c.reduce((sum, x) => sum + Number(x.credits || 0), 0)
        });
      })
      .catch(e => alive && setError(e.message));
    return () => { alive = false; };
  }, []);

  if (error) return <div className="alert error" role="alert">{error}</div>;
  if (!stats) return <p className="meta">Мэдээлэл ачаалж байна...</p>;

  return (
    <section className="panel">
      <h2>Course Statistics</h2>
      <dl className="detail">
        <dt>Нийт хичээл</dt><dd>{stats.courses}</dd>
        <dt>Нийт кредит</dt><dd>{stats.credits}</dd>
        <dt>Нийт оюутан</dt><dd>{stats.students}</dd>
        <dt>Нийт багш</dt><dd>{stats.teachers}</dd>
        <dt>Тэнхим</dt><dd>{stats.departments}</dd>
        <dt>Өрөө</dt><dd>{stats.rooms}</dd>
      </dl>
    </section>
  );
}
