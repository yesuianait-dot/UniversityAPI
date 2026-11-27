"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";

const EMPTY_FORM = {
  code: "",
  name: "",
  credits: 3,
  departmentId: "",
  teacherId: "",
  roomId: ""
};

export default function DashboardPage() {
  const { user, ready, logout } = useAuth();

  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // form === null бол нуугдсан. editingId === null бол "нэмэх", өөрөөр "засах"
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // UI-д товч харуулах эсэх. Жинхэнэ шалгалт backend дээр хийгдэнэ.
  const canWrite = user && ["admin", "teacher"].includes(user.role);
  const canDelete = user && user.role === "admin";

  const handleError = useCallback(
    e => {
      if (e.status === 401) {
        logout();
        return;
      }
      setError(e.message);
    },
    [logout]
  );

  const loadAll = useCallback(async () => {
    try {
      setError("");
      const [c, d, t, r] = await Promise.all([
        apiFetch("/courses"),
        apiFetch("/departments"),
        apiFetch("/teachers"),
        apiFetch("/rooms")
      ]);
      setCourses(c);
      setDepartments(d);
      setTeachers(t);
      setRooms(r);
    } catch (e) {
      handleError(e);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  useEffect(() => {
    if (ready) loadAll();
  }, [ready, loadAll]);

  const nameOf = (list, id, fn) => {
    const item = list.find(x => x.id === id);
    return item ? fn(item) : "—";
  };

  const totalCredits = courses.reduce((sum, c) => sum + Number(c.credits || 0), 0);

  function openCreate() {
    setNotice("");
    setError("");
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
  }

  function openEdit(course) {
    setNotice("");
    setError("");
    setEditingId(course.id);
    setForm({
      code: course.code,
      name: course.name,
      credits: course.credits,
      departmentId: course.departmentId ?? "",
      teacherId: course.teacherId ?? "",
      roomId: course.roomId ?? ""
    });
  }

  function closeForm() {
    setForm(null);
    setEditingId(null);
  }

  const setField = (key, value) => setForm(f => ({ ...f, [key]: value }));

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const body = {
      code: form.code,
      name: form.name,
      credits: Number(form.credits)
    };
    ["departmentId", "teacherId", "roomId"].forEach(k => {
      if (form[k] !== "") body[k] = Number(form[k]);
    });

    try {
      if (editingId === null) {
        await apiFetch("/courses", { method: "POST", body: JSON.stringify(body) });
        setNotice("Хичээл нэмэгдлээ.");
      } else {
        await apiFetch(`/courses/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(body)
        });
        setNotice("Хичээл шинэчлэгдлээ.");
      }
      closeForm();
      await loadAll();
    } catch (e) {
      handleError(e);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(course) {
    if (!confirm(`"${course.name}" хичээлийг устгах уу?`)) return;
    setError("");
    setNotice("");
    try {
      await apiFetch(`/courses/${course.id}`, { method: "DELETE" });
      setNotice("Хичээл устгагдлаа.");
      await loadAll();
    } catch (e) {
      handleError(e);
    }
  }

  if (!ready) return <p className="meta">Ачаалж байна...</p>;

  return (
    <main>
      <div className="toolbar">
        <div>
          <h1>Хичээлүүд</h1>
          <p className="meta">Тавтай морил, {user.username}</p>
        </div>
        <div className="who">
          <span className={`badge ${user.role}`}>{user.role}</span>
          <button className="btn secondary small" onClick={logout}>
            Гарах
          </button>
        </div>
      </div>

      <section className="stats" aria-label="Нийт тоо">
        <div className="stat">
          <span className="stat-num">{courses.length}</span>
          <span className="stat-label">Хичээл</span>
        </div>
        <div className="stat">
          <span className="stat-num">{totalCredits}</span>
          <span className="stat-label">Нийт кредит</span>
        </div>
        <div className="stat">
          <span className="stat-num">
            {new Set(courses.map(c => c.teacherId).filter(Boolean)).size}
          </span>
          <span className="stat-label">Хичээл заадаг багш</span>
        </div>
        <div className="stat">
          <span className="stat-num">{rooms.length}</span>
          <span className="stat-label">Өрөө</span>
        </div>
      </section>

      {error && <div className="alert error" role="alert">{error}</div>}
      {notice && <div className="alert success" role="status">{notice}</div>}

      {canWrite && !form && (
        <p>
          <button className="btn" onClick={openCreate}>Хичээл нэмэх</button>
        </p>
      )}

      {form && (
        <form className="panel" onSubmit={handleSave}>
          <h2>{editingId === null ? "Шинэ хичээл" : "Хичээл засах"}</h2>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="code">Код</label>
              <input id="code" value={form.code} onChange={e => setField("code", e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="name">Нэр</label>
              <input id="name" value={form.name} onChange={e => setField("name", e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="credits">Кредит</label>
              <input id="credits" type="number" min="0" value={form.credits} onChange={e => setField("credits", e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="departmentId">Тэнхим</label>
              <select id="departmentId" value={form.departmentId} onChange={e => setField("departmentId", e.target.value)}>
                <option value="">Сонгоогүй</option>
                {departments.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="teacherId">Багш</label>
              <select id="teacherId" value={form.teacherId} onChange={e => setField("teacherId", e.target.value)}>
                <option value="">Сонгоогүй</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.firstName} {t.lastName}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="roomId">Өрөө</label>
              <select id="roomId" value={form.roomId} onChange={e => setField("roomId", e.target.value)}>
                <option value="">Сонгоогүй</option>
                {rooms.map(r => (
                  <option key={r.id} value={r.id}>{r.code} ({r.building}-р барилга)</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn" type="submit" disabled={saving}>
              {saving ? "Хадгалж байна..." : "Хадгалах"}
            </button>
            <button className="btn secondary" type="button" onClick={closeForm}>
              Болих
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="meta">Хичээлүүдийг ачаалж байна...</p>
      ) : courses.length === 0 ? (
        <p className="empty">
          Хичээл алга.{canWrite ? " \"Хичээл нэмэх\" товчоор эхний хичээлээ оруулна уу." : ""}
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Код</th>
                <th>Нэр</th>
                <th>Кредит</th>
                <th>Тэнхим</th>
                <th>Багш</th>
                <th>Өрөө</th>
                <th><span className="meta">Үйлдэл</span></th>
              </tr>
            </thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.id}>
                  <td><span className="code">{c.code}</span></td>
                  <td>{c.name}</td>
                  <td>{c.credits}</td>
                  <td>{nameOf(departments, c.departmentId, d => d.name)}</td>
                  <td>{nameOf(teachers, c.teacherId, t => `${t.firstName} ${t.lastName}`)}</td>
                  <td>{nameOf(rooms, c.roomId, r => r.code)}</td>
                  <td className="actions">
                    <Link className="btn secondary small" href={`/dashboard/courses/${c.id}`}>
                      Дэлгэрэнгүй
                    </Link>
                    {canWrite && (
                      <button className="btn secondary small" onClick={() => openEdit(c)}>
                        Засах
                      </button>
                    )}
                    {canDelete && (
                      <button className="btn danger small" onClick={() => handleDelete(c)}>
                        Устгах
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}