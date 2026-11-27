import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CourseSearch from "@/components/CourseSearch";
import Welcome from "@/components/Welcome";

// Хүсэлт болгонд сервер дээр дахин үүсгэнэ
export const dynamic = "force-dynamic";

export default async function CoursesServerPage() {
  // login үед /api/session-ээр тавьсан HttpOnly cookie-г сервер уншина
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login");

  const headers = { Authorization: `Bearer ${token}` };

  const [coursesRes, meRes] = await Promise.all([
    fetch(`${process.env.API_URL}/courses`, { cache: "no-store", headers }),
    fetch(`${process.env.API_URL}/auth/me`, { cache: "no-store", headers })
  ]);

  if (coursesRes.status === 401) redirect("/login");
  if (!coursesRes.ok) {
    throw new Error("Course мэдээлэл авахад алдаа гарлаа");
  }

  const courses = await coursesRes.json();
  const me = meRes.ok ? await meRes.json() : null;

  return (
    <main>
      <h1>Course жагсаалт — SSR</h1>
      <p className="lead">
        Жагсаалтыг хүсэлт ирэх үед Next.js сервер дээр backend-ээс татаж HTML болгон хөтөч рүү илгээнэ.
        Page Source харахад жагсаалт HTML дотор шууд байна.
      </p>

      {/* Server Component дотор Client Component: өгөгдлийг сервер татаж, хайлтыг хөтөч хийнэ */}
      <CourseSearch courses={courses} />
      <Welcome />

      <p className="meta">
        Хэрэглэгч: {me ? `${me.username} (${me.role})` : "—"}. Сервер дээр үүссэн цаг:{" "}
        {new Date().toLocaleTimeString("mn-MN")}
      </p>
    </main>
  );
}
