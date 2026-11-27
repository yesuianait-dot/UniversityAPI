import Link from "next/link";
import AuthShell from "@/components/AuthShell";

export default function HomePage() {
  return (
    <AuthShell title="Тавтай морилно уу">
  
      <div className="auth-actions">
        <Link className="btn-pill" href="/login">Нэвтрэх</Link>
        <Link className="auth-link" href="/register">Бүртгүүлэх</Link>
      </div>
    </AuthShell>
  );
}
