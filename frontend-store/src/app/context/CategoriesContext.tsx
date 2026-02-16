import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getCategories, type CategoryRes } from '../api/client';
import { getIcon } from '../lib/icons';

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  count?: number;
  icon: ReturnType<typeof getIcon>;
  color: string;
}

interface CategoriesContextValue {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const CategoriesContext = createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCategories().then((res) => {
      if (cancelled) return;
      if (res.error) {
        setError(res.error);
        setCategories([]);
      } else if (res.data?.data) {
        setCategories(
          res.data.data.map((c: CategoryRes) => ({
            id: c.slug || c._id,
            name: c.name,
            slug: c.slug,
            imageUrl: c.imageUrl,
            icon: getIcon(c.icon || 'Package'),
            color: c.color || 'text-primary',
          }))
        );
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <CategoriesContext.Provider value={{ categories, loading, error }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategoriesContext() {
  const ctx = useContext(CategoriesContext);
  return ctx ?? { categories: [], loading: false, error: null };
}
