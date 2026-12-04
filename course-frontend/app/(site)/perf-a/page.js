"use client";

// ===== A ХУВИЛБАР (ОНОВЧЛОЛЫН ӨМНӨХ) =====
// memo/useMemo/useCallback байхгүй, <img>, Report-ийг шууд (static) import хийсэн.
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";
import { renderStats, resetRenderStats } from "@/lib/renderStats";
import CourseBannerPlain from "@/components/CourseBannerPlain";
import CourseItemPlain from "@/components/CourseItemPlain";
import Report from "@/components/Report";

export default function PerfA() {
  const { ready } = useAuth();
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0);
  const [big, setBig] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [renders, setRenders] = useState(0);

  useEffect(() => {
    if (ready) apiFetch("/courses").then(setCourses).catch(() => {});
  }, [ready]);

  // Render бүрд дахин тооцоолно
  const data = big
    ? Array.from({ length: 300 }, (_, i) => ({ ...courses[i % courses.length], id: i + 1 }))
    : courses;
  const filtered = data.filter(c =>
    (c.name || "").toLowerCase().includes(keyword.toLowerCase())
  );

  // Render бүрд шинэ function үүснэ
  const handleSelect = id => setSelectedId(id);

  if (!ready) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <h1>Туршилт A — оновчлолгүй</h1>
      <CourseBannerPlain />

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
            <CourseItemPlain
              key={c.id}
              course={c}
              selected={c.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
        </ul>
      </section>

      <button className="btn" onClick={() => setShowReport(true)}>Тайлан харах</button>
      {showReport && <Report />}
    </main>
  );
}
