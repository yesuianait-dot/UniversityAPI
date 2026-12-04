"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Report = dynamic(() => import("./Report"), {
  loading: () => <p className="meta">Тайлан ачаалж байна...</p>
});

export default function DynamicReportPanel() {
  const [showReport, setShowReport] = useState(false);

  return (
    <section className="panel">
      <h2>next/dynamic — Report</h2>
      <button className="btn" onClick={() => setShowReport(true)} disabled={showReport}>
        Тайлан нээх
      </button>
      {showReport && <Report />}
    </section>
  );
}
