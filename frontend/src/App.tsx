import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './store/auth';
import { api } from './lib/api';
import { NAV, ALL_ITEMS } from './lib/catalog';
import AppShell from './components/AppShell';
import Login from './pages/Login';
import ResourcePage from './pages/ResourcePage';
import Dashboard from './pages/Dashboard';
import MrpPlanner from './pages/MrpPlanner';
import Procurement from './pages/Procurement';
import Production from './pages/Production';
import Qc from './pages/Qc';
import Sales from './pages/Sales';
import Finance from './pages/Finance';
import Recall from './pages/Recall';
import Rbac from './pages/Rbac';
import Rnd from './pages/Rnd';
import BomBuilder from './pages/BomBuilder';
import Quotations from './pages/Quotations';
import Payroll from './pages/Payroll';
import Users from './pages/Users';
import Opname from './pages/Opname';
import Invoices from './pages/Invoices';
import Forecast from './pages/Forecast';
import Mps from './pages/Mps';
import ScheduleBoard from './pages/ScheduleBoard';
import Capacity from './pages/Capacity';
import WorkCalendar from './pages/WorkCalendar';

const CUSTOM: Record<string, () => JSX.Element> = {
  dashboard: Dashboard, mrp: MrpPlanner, procurement: Procurement, production: Production,
  qc: Qc, sales: Sales, finance: Finance, recall: Recall, rbac: Rbac, rnd: Rnd,
  bom: BomBuilder, quotation: Quotations, payroll: Payroll, users: Users, opname: Opname, invoices: Invoices,
  forecast: Forecast, mps: Mps, schedule: ScheduleBoard, capacity: Capacity, calendar: WorkCalendar,
};

export default function App() {
  const { accessToken, user, setUser, can } = useAuth();

  // Refresh permissions/profile on load
  useEffect(() => {
    if (accessToken) api.get('/auth/me').then((r) => setUser(r.data.data)).catch(() => {});
  }, [accessToken]);

  if (!accessToken || !user) return <Login />;

  // Landing: first nav item the user can access
  const landing = ALL_ITEMS.find((i) => can(i.perm))?.path ?? '/';

  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          {NAV.flatMap((g) => g.items).map((item) => {
            if (!can(item.perm)) return null;
            const El = item.custom ? CUSTOM[item.custom] : () => <ResourcePage item={item} />;
            return <Route key={item.path} path={item.path} element={<El />} />;
          })}
          <Route path="*" element={<Navigate to={landing} replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
