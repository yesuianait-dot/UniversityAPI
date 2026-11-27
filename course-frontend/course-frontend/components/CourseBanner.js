import Image from "next/image";

// B хувилбар: next/image — хэмжээ тохируулах, webp/avif, lazy loading, srcset
export default function CourseBanner() {
  return (
    <section>
      <h2>Course Management</h2>
      <Image
        src="/images/course.jpg"
        alt="Course banner"
        width={800}
        height={400}
        sizes="(max-width: 800px) 100vw, 800px"
        style={{ width: "100%", height: "auto", borderRadius: 10 }}
        priority
      />
    </section>
  );
}
