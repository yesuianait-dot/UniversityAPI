// A хувилбар (өмнөх): энгийн <img>. Эх файлыг бүтнээр нь, оновчлолгүй татна.
export default function CourseBannerPlain() {
  return (
    <section>
      <h2>Course Management</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/course.jpg"
        alt="Course banner"
        width={800}
        height={400}
        style={{ width: "100%", height: "auto", borderRadius: 10 }}
      />
    </section>
  );
}
