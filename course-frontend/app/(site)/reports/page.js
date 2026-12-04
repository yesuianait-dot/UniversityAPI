import ReportPanel from "@/components/ReportPanel";
import DynamicChartPanel from "@/components/DynamicChartPanel";

export default function ReportsPage() {
  return (
    <main>
      <h1>Reports</h1>
      <p className="lead">
        Тайлан болон график нь товч дармагц л татагдана (Network → JS хэсгээс шинэ chunk харна).
      </p>
      <ReportPanel />
      <DynamicChartPanel />
    </main>
  );
}
