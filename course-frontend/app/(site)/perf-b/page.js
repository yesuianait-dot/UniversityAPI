"use client";

// ===== B ХУВИЛБАР (ОНОВЧЛОЛЫН ДАРАА) =====
// React.memo, useMemo, useCallback, next/image, next/dynamic, API кеш.
import { useCallback, useEffect, useMemo, useState } from "react";
import { apiFetchCached } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";
import { renderStats, resetRenderStats } from "@/lib/renderStats";
import CourseBanner from "@/components/CourseBanner";
import CourseItem from "@/components/CourseItem";
import DynamicReportPanel from "@/components/DynamicReportPanel";

export default function PerfB() {
  const { ready } = useAuth();
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0);
  const [big, setBig] = useState(false);
  const [renders, setRenders] = useState(0);

  useEffect(() => {
    if (ready) apiFetchCached("/courses").then(setCourses).catch(() => {});
  }, [ready]);

  const data = useMemo(
    () =>
      big && courses.length
        ? Array.from({ length: 300 }, (_, i) => ({ ...courses[i % courses.length], id: i + 1 }))
        : courses,
    [big, courses]
  );

  // counter өөрчлөгдөхөд энэ тооцоолол дахин ажиллахгүй
  const filtered = useMemo(
    () => data.filter(c => (c.name || "").toLowerCase().includes(keyword.toLowerCase())),
    [data, keyword]
  );

  // Тогтвортой reference — memo-той CourseItem дахин render хийгдэхгүй
  const handleSelect = useCallback(id => setSelectedId(id), []);

  if (!ready) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <h1>Туршилт B — оновчлолтой</h1>
      <CourseBanner />

      <section className="panel">
        <div className="chips">
          <button className="btn" onClick={() => setCounter(c => c + 1)}>Counter: {counter}</button>
          <label className="check">
            <input type="checkbox" checked={big} onChange={e => setBig(e.target.checked)} />
            300 мөр болгох
          </label>
          <button className="btn secondary small" onClick={() => setRenders(renderStats.courseItem)}>
            Render тоог харах: {renders}
          </button>
          <button className="btn secondary small" onClick={() => { resetRenderStats(); setRenders(0); }}>
            Тэглэх
          </button>
        </div>
        <input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="Хичээлийн нэр..."
        />
        <ul className="plain-list">
          {filtered.map(c => (
            <CourseItem
              key={c.id}
              course={c}
              selected={c.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
        </ul>
      </section>

      <DynamicReportPanel />
    </main>
  );
}
