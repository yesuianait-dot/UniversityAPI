"use client";

import { useEffect, useState } from "react";
import { apiFetchCached } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";
import CourseBanner from "@/components/CourseBanner";
import CourseActions from "@/components/CourseActions";
import CourseSearch from "@/components/CourseSearch";
import CourseSelector from "@/components/CourseSelector";

export default function CoursesPage() {
  const { ready, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // dependency: [ready, logout] — render бүрд биш, зөвхөн нэвтрэлт бэлэн болоход 1 удаа
  useEffect(() => {
    if (!ready) return;
    apiFetchCached("/courses")
      .then(setCourses)
      .catch(e => (e.status === 401 ? logout() : setError(e.message)))
      .finally(() => setLoading(false));
  }, [ready, logout]);

  if (!ready) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <h1>Courses</h1>
      <CourseBanner />
      <CourseActions />

      {loading && <p className="meta">Мэдээлэл ачаалж байна...</p>}
      {error && <div className="alert error" role="alert">Мэдээлэл авахад алдаа гарлаа: {error}</div>}
      {!loading && !error && (
        <>
          <CourseSearch courses={courses} />
          <CourseSelector courses={courses} />
        </>
      )}
    </main>
  );
}
