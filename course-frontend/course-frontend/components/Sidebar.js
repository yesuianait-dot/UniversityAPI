import NavLinks from "./NavLinks";

const LAB_LINKS = [
  ["/courses-client", "CSR (Lab 3-4)"],
  ["/courses-server", "SSR (Lab 3-4)"],
  ["/about-courses", "SSG (Lab 3-4)"],
  ["/cache-demo", "Caching"],
  ["/perf-a", "Туршилт A (өмнө)"],
  ["/perf-b", "Туршилт B (дараа)"]
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="meta">Лабораторийн туршилтууд</p>
      <NavLinks links={LAB_LINKS} label="Туршилтын цэс" />
    </aside>
  );
}
