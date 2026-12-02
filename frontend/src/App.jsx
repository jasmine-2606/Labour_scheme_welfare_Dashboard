import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import PageErrorBoundary from "./components/PageErrorBoundary";

const Dashboard = lazy(() => import("./pages/OverviewDashboard"));
const Schemes = lazy(() => import("./pages/Schemes"));
const Applications = lazy(() => import("./pages/Applications"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Reports = lazy(() => import("./pages/Reports"));

function App() {
  return (
    <Suspense fallback={<div className="analytics-loading" role="status">Loading page...</div>}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<PageErrorBoundary><Dashboard /></PageErrorBoundary>} />
          <Route path="/schemes" element={<PageErrorBoundary><Schemes /></PageErrorBoundary>} />
          <Route path="/applications" element={<PageErrorBoundary><Applications /></PageErrorBoundary>} />
          <Route path="/analytics" element={<PageErrorBoundary><Analytics /></PageErrorBoundary>} />
          <Route path="/reports" element={<PageErrorBoundary><Reports /></PageErrorBoundary>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
