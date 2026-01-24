// lib/queries/useSubCategories.js
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api/client';

const fetchSubCategories = async (categoryId) => {
  const { data } = await api.get('/subcategories', {
    params: {
      category: categoryId,
      isActive: true,
    },
  });

  return data;
};

export const useSubCategories = (categoryId) => {
  return useQuery({
    queryKey: ['subcategories', categoryId],
    queryFn: () => fetchSubCategories(categoryId),
    enabled: !!categoryId,
  });
};
