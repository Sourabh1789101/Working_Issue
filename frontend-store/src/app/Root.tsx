import { Outlet } from 'react-router';
import { PortalHeader } from './components/PortalHeader';
import { CategoriesProvider } from './context/CategoriesContext';

// Auth + Cart providers are now in AppProviders (parent layout route)
export function Root() {
  return (
    <CategoriesProvider>
      <div className="min-h-screen bg-white">
        <PortalHeader />
        <Outlet />
      </div>
    </CategoriesProvider>
  );
}
