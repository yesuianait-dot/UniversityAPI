"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const CourseChart = dynamic(() => import("./CourseChart"), {
  loading: () => <p className="meta">График ачаалж байна...</p>
});

export default function DynamicChartPanel() {
  const [show, setShow] = useState(false);

  return (
    <section className="panel">
      <h2>next/dynamic — Chart</h2>
      <button className="btn" onClick={() => setShow(true)} disabled={show}>
        График харах
      </button>
      {show && <CourseChart />}
    </section>
  );
}
