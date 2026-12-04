import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default function SiteLayout({ children }) {
  return (
    <div className="shell">
      <Sidebar />
      <div className="content">
        <Topbar />
        <div className="page">{children}</div>
      </div>
    </div>
  );
}
