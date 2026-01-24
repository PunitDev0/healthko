// lib/queries/useCategoryBySlug.js
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api/client';

const fetchCategoryBySlug = async (slug) => {
  const { data } = await api.get('/categories', {
    params: { isActive: true },
  });

  return data.categories.find((cat) => cat.slug === slug);
};

export const useCategoryBySlug = (slug) => {
  return useQuery({
    queryKey: ['category', slug],
    queryFn: () => fetchCategoryBySlug(slug),
    enabled: !!slug,
  });
};
