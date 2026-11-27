"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL, saveSession } from "@/lib/api";
import AuthShell from "@/components/AuthShell";
import GlassInput from "@/components/GlassInput";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();

      if (!response.ok) {
        setError(
          response.status === 401
            ? "Нэвтрэх нэр эсвэл нууц үг буруу байна"
            : data.message || "Нэвтрэхэд алдаа гарлаа"
        );
        return;
      }

      // CSR хуудаснуудад зориулж localStorage-д хадгална (сургалтын эхний хувилбар)
      saveSession(data.token, data.user);
      setUser(data.user); // shared state: Header, Dashboard бүгд үүнийг уншина

      // SSR хуудаснуудад зориулж HttpOnly cookie тавина
      await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: data.token })
      });

      router.push("/dashboard");
    } catch {
      setError("Сервертэй холбогдож чадсангүй. Backend ажиллаж байгаа эсэхийг шалгана уу.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Системд нэвтрэх">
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
          label="Нууц үг"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        <div className="auth-actions">
          <button className="btn-pill" type="submit" disabled={loading}>
            {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
          </button>
          <Link className="auth-link" href="/register">Бүртгүүлэх</Link>
        </div>
      </form>
    </AuthShell>
  );
}
