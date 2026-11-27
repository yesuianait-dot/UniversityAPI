import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <div className="shell">
        <Sidebar />
        <div className="page">{children}</div>
      </div>
    </>
  );
}
