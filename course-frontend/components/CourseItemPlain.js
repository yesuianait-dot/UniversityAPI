"use client";

import { countRender } from "@/lib/renderStats";

// A хувилбар (өмнөх): memo ашиглаагүй. Parent render бүрд дахин render хийнэ.
export default function CourseItemPlain({ course, selected = false, onSelect }) {
  countRender(course.name);
  return (
    <li className={selected ? "item selected" : "item"}>
      <span className="code">{course.code}</span> {course.name}
      {onSelect && (
        <button className="btn secondary small" onClick={() => onSelect(course.id)}>
          {selected ? "Сонгосон" : "Сонгох"}
        </button>
      )}
    </li>
  );
}
