export const dynamic = "force-static";

const builtAt = new Date().toLocaleString("mn-MN");

export default function AboutCoursesPage() {
  return (
    <main>
      <h1>Хичээлийн мэдээлэл — SSG</h1>
      <p className="lead">
        Энэ хуудас нь нийтэд нээлттэй, тогтмол мэдээлэл харуулна. Хэрэглэгч бүрт
        ижил HTML очдог тул нэвтрэлт шаардахгүй.
      </p>
      <p className="meta">
        Build хийгдсэн цаг: {builtAt}. Хуудсыг дахин ачаалсан ч энэ цаг өөрчлөгдөхгүй.
      </p>
    </main>
  );
}
