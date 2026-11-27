"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function StudentDetails({ id }) {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setStudent(null);
    setError("");
    apiFetch(`/students/${id}`)
      .then(s => alive && setStudent(s))
      .catch(e => alive && setError(e.message));
    return () => { alive = false; };
  }, [id]);

  if (error) return <div className="alert error" role="alert">{error}</div>;
  if (!student) return <p className="meta">Дэлгэрэнгүй ачаалж байна...</p>;

  return (
    <div className="panel">
      <h3>{student.firstName} {student.lastName}</h3>
      <dl className="detail">
        <dt>ID</dt><dd>{student.id}</dd>
        <dt>Имэйл</dt><dd>{student.email}</dd>
      </dl>
    </div>
  );
}
