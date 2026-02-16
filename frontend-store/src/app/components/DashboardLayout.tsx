import { CategorySidebar } from './CategorySidebar';
import { Outlet } from 'react-router';

export function DashboardLayout() {
  return (
    <div className="flex">
      <CategorySidebar />
      <Outlet />
    </div>
  );
}
