"use client";

import { useCallback, useMemo, useState } from "react";
import CourseItem from "./CourseItem";

export default function CourseSearch({ courses }) {
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // useMemo: courses эсвэл keyword өөрчлөгдөөгүй бол шүүлтийг дахин хийхгүй
  const filteredCourses = useMemo(() => {
    const k = keyword.toLowerCase();
    return courses.filter(c => (c.name || "").toLowerCase().includes(k));
  }, [courses, keyword]);

  // useCallback: memo-той CourseItem-д ижил function reference дамжуулна
  const handleSelect = useCallback(id => setSelectedId(id), []);

  return (
    <section className="panel">
      <h2>Хичээл хайх</h2>
      <div className="search-row">
        <input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="Хичээлийн нэр..."
        />
        <button className="btn secondary" onClick={() => setKeyword("")}>
          Цэвэрлэх
        </button>
      </div>
      <p className="meta">{filteredCourses.length} / {courses.length} хичээл</p>
      <ul className="plain-list">
        {filteredCourses.map(c => (
          <CourseItem
            key={c.id}
            course={c}
            selected={c.id === selectedId}
            onSelect={handleSelect}
          />
        ))}
      </ul>
    </section>
  );
}
