"use client";

import { useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";
import AuthShell from "@/components/AuthShell";
import GlassInput from "@/components/GlassInput";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // role илгээхгүй: backend өөрөө "student" гэж тогтооно
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();

      if (!response.ok) {
        setError(
          response.status === 409
            ? "Энэ нэвтрэх нэр бүртгэлтэй байна"
            : data.message || "Бүртгүүлэхэд алдаа гарлаа"
        );
        return;
      }
      setDone(true);
    } catch {
      setError("Сервертэй холбогдож чадсангүй. Backend ажиллаж байгаа эсэхийг шалгана уу.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <AuthShell title="Бүртгэл амжилттай">
        <p className="auth-text">Одоо нэвтэрч орж болно.</p>
        <div className="auth-actions">
          <Link className="btn-pill" href="/login">Нэвтрэх</Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Бүртгүүлэх">
      <form onSubmit={handleSubmit}>
        {error && <div className="glass-alert" role="alert">{error}</div>}

        <GlassInput
          id="username"
          label="Нэвтрэх нэр"
          value={username}
          onChange={e => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
        <GlassInput
          id="password"
          label="Нууц үг (8-аас дээш тэмдэгт)"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
          minLength={8}
          required
        />

        <div className="auth-actions">
          <button className="btn-pill" type="submit" disabled={loading}>
            {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
          </button>
          <Link className="auth-link" href="/login">Нэвтрэх</Link>
        </div>
      </form>
    </AuthShell>
  );
}
