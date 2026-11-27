import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// Нэг fetch-ийн хугацааг хэмжиж буцаана
async function timedFetch(path, options, headers) {
  const start = performance.now();
  const res = await fetch(`${process.env.API_URL}${path}`, { ...options, headers });
  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  const data = await res.json();
  return { data, ms: performance.now() - start };
}

export default async function CacheDemoPage() {
  const token = (await cookies()).get("token")?.value;
  if (!token) redirect("/login");
  const headers = { Authorization: `Bearer ${token}` };

  // Байнга өөрчлөгддөг өгөгдөл: үргэлж шинэ
  const courses = await timedFetch("/courses", { cache: "no-store" }, headers);
  // Өөрчлөлт багатай өгөгдөл: 60 секунд кешлээд дараа нь дахин баталгаажуулна
  const departments = await timedFetch("/departments", { next: { revalidate: 60 } }, headers);

  return (
    <main>
      <h1>Caching: no-store ба revalidate</h1>
      <p className="lead">
        Хуудсыг хэд хэдэн удаа дахин ачаалж, backend-ийн терминалд хэдэн хүсэлт
        ирж буйг (<code>GET /courses</code>, <code>GET /departments</code>) харьцуулна.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Endpoint</th><th>fetch тохиргоо</th><th>Мөр</th><th>Хугацаа (мс)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="code">/courses</span></td>
              <td>cache: &quot;no-store&quot;</td>
              <td>{courses.data.length}</td>
              <td>{courses.ms.toFixed(1)}</td>
            </tr>
            <tr>
              <td><span className="code">/departments</span></td>
              <td>next: {"{ revalidate: 60 }"}</td>
              <td>{departments.data.length}</td>
              <td>{departments.ms.toFixed(1)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="meta">
        Сервер дээр render хийсэн цаг: {new Date().toLocaleTimeString("mn-MN")}.
        revalidate-тэй fetch 60 секундийн дотор кешээс хариулдаг тул backend-д дахин хүсэлт очихгүй,
        хугацаа нь ихэвчлэн хамаагүй богино гарна. Кеш нь Authorization header бүрээр тусдаа хадгалагддаг.
      </p>
    </main>
  );
}
