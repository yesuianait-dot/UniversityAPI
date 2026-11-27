"use client";

import { useState } from "react";

export default function CourseSelector({ courses }) {
  const [selected, setSelected] = useState(null);

  return (
    <section className="panel">
      <h2>Хичээл сонгох</h2>
      <div className="chips">
        {courses.map(c => (
          <button
            key={c.id}
            className={`btn small ${selected?.id === c.id ? "" : "secondary"}`}
            onClick={() => setSelected(c)}
          >
            {c.name}
          </button>
        ))}
      </div>
      {selected && (
        <div>
          <h3>{selected.name}</h3>
          <dl className="detail">
            <dt>ID</dt><dd>{selected.id}</dd>
            <dt>Код</dt><dd>{selected.code}</dd>
            <dt>Кредит</dt><dd>{selected.credits}</dd>
          </dl>
        </div>
      )}
    </section>
  );
}
