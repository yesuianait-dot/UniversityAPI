"use client";

import React from "react";
import { countRender } from "@/lib/renderStats";

// B хувилбар: prop-ууд өөрчлөгдөөгүй бол дахин render хийхгүй
function CourseItem({ course, selected = false, onSelect }) {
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

export default React.memo(CourseItem);
