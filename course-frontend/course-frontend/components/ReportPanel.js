"use client";

import { lazy, Suspense, useState } from "react";

// React.lazy: Report-ийн код товч дарах хүртэл татагдахгүй
const Report = lazy(() => import("./Report"));

export default function ReportPanel() {
  const [showReport, setShowReport] = useState(false);

  return (
    <section className="panel">
      <h2>React.lazy + Suspense</h2>
      <button className="btn" onClick={() => setShowReport(true)} disabled={showReport}>
        Тайлан харах
      </button>
      {showReport && (
        <Suspense fallback={<p className="meta">Тайлан ачаалж байна...</p>}>
          <Report />
        </Suspense>
      )}
    </section>
  );
}
