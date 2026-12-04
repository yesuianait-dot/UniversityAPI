"use client";

import { useEffect, useState } from "react";
import { apiFetchCached } from "@/lib/api";

// Тэнхим тус бүрийн нийт кредит — гадны сангүй, энгийн SVG баган график.
export default function CourseChart() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([apiFetchCached("/courses"), apiFetchCached("/departments")])
      .then(([courses, departments]) => {
        if (!alive) return;
        setRows(
          departments.map(d => ({
            name: d.name,
            credits: courses
              .filter(c => c.departmentId === d.id)
              .reduce((sum, c) => sum + Number(c.credits || 0), 0)
          }))
        );
      })
      .catch(e => alive && setError(e.message));
    return () => { alive = false; };
  }, []);

  if (error) return <div className="alert error" role="alert">{error}</div>;
  if (!rows) return <p className="meta">График ачаалж байна...</p>;

  const max = Math.max(1, ...rows.map(r => r.credits));
  const barH = 28;

  return (
    <section className="panel">
      <h2>Тэнхимийн кредит</h2>
      <svg
        role="img"
        aria-label="Тэнхим тус бүрийн нийт кредит"
        viewBox={`0 0 420 ${rows.length * (barH + 10) + 10}`}
        width="100%"
      >
        {rows.map((r, i) => {
          const y = 10 + i * (barH + 10);
          const w = (r.credits / max) * 240;
          return (
            <g key={r.name}>
              <text x="0" y={y + 19} fontSize="13" fill="currentColor">{r.name}</text>
              <rect x="110" y={y} width={w} height={barH} rx="4" fill="var(--accent)" />
              <text x={116 + w} y={y + 19} fontSize="13" fill="currentColor">{r.credits}</text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}
