import { useState, useEffect } from 'react';
import { getProductsByCategory, getProducts, type ProductRes } from '../api/client';

export interface Product {
  id: string;
  name: string;
  code: string;
  image: string;
  category: string;
  materials: string[];
  sizes: { name: string; dimensions: string }[];
  priceRange: { min: number; max: number };
  description: string;
}

function mapProduct(p: ProductRes): Product {
  const min = p.priceMin ?? p.price;
  const max = p.priceMax ?? p.price;
  return {
    id: p._id,
    name: p.name,
    code: p.code || p._id.slice(-6),
    image: p.imageUrl || 'https://images.unsplash.com/photo-1768391548073-afe6a7255b8a?w=400',
    category: p.category,
    materials: p.materials?.length ? p.materials : ['aluminum'],
    sizes: p.sizes?.length ? p.sizes : [{ name: 'Standard', dimensions: '-' }],
    priceRange: { min, max },
    description: p.description || '',
  };
}

export function useProductsByCategory(categoryId: string | undefined) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setProducts([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getProductsByCategory(categoryId).then((res) => {
      if (cancelled) return;
      if (res.error) {
        setError(res.error);
        setProducts([]);
      } else if (res.data?.data) {
        setProducts(res.data.data.map(mapProduct));
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  return { products, loading, error };
}

export function useAllProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getProducts().then((res) => {
      if (cancelled) return;
      if (res.error) {
        setError(res.error);
        setProducts([]);
      } else if (res.data?.data) {
        setProducts(res.data.data.map(mapProduct));
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}
