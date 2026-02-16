import { Link, useLocation } from 'react-router';
import { useCategoriesContext } from '../context/CategoriesContext';

interface CategorySidebarProps {
  collapsed?: boolean;
}

export function CategorySidebar({ collapsed = false }: CategorySidebarProps) {
  const location = useLocation();
  const { categories, loading, error } = useCategoriesContext();
  const activeCategory = location.pathname.split('/')[2] || '';

  if (loading) {
    return (
      <aside className="bg-white border-r border-gray-200 h-screen sticky top-16 w-64 p-4">
        <div className="animate-pulse space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 bg-gray-200 rounded" />
          ))}
        </div>
      </aside>
    );
  }

  if (error) {
    return (
      <aside className="bg-white border-r border-gray-200 h-screen sticky top-16 w-64 p-4">
        <p className="text-sm text-red-600">{error}</p>
      </aside>
    );
  }

  return (
    <aside className={`bg-white border-r border-gray-200 h-screen sticky top-16 overflow-y-auto transition-all ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-4">
        {!collapsed && (
          <h2 className="text-sm font-bold text-muted-foreground mb-4 px-2">
            CATEGORIES
          </h2>
        )}
        <nav className="space-y-1">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id || activeCategory === category.slug;
            return (
              <Link
                key={category.id}
                to={`/store/category/${category.id}`}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                  isActive ? 'bg-primary text-white shadow-md' : 'hover:bg-gray-100 text-gray-700'
                }`}
                title={collapsed ? category.name : ''}
              >
                {category.imageUrl ? (
                  <img src={category.imageUrl} alt="" className={`w-5 h-5 flex-shrink-0 rounded object-cover ${isActive ? 'opacity-90' : ''}`} />
                ) : (
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : category.color}`} />
                )}
                {!collapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium truncate">{category.name}</span>
                    {category.count != null && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                        {category.count}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
