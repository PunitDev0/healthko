import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api/client';

const fetchServices = async ({
  categoryId,
  subCategoryId,
  minPrice,
  maxPrice,
  sort,
  page,
  limit,
}) => {
  const { data } = await api.get('/services', {
    params: {
      category: categoryId,
      subCategory: subCategoryId || undefined,
      minPrice,
      maxPrice,
      sort,        // price_desc | price_asc
      page,        // current page
      limit,       // items per page
      isActive: true,
    },
  });

  return data;
};

export const useServices = ({
  categoryId,
  subCategoryId,
  minPrice = 0,
  maxPrice = 15000,
  sort = 'price_desc',
  page = 1,
  limit = 6,
}) => {
  return useQuery({
    queryKey: [
      'services',
      categoryId,
      subCategoryId,
      minPrice,
      maxPrice,
      sort,
      page,
      limit,
    ],
    queryFn: () =>
      fetchServices({
        categoryId,
        subCategoryId,
        minPrice,
        maxPrice,
        sort,
        page,
        limit,
      }),
    enabled: !!categoryId,
    keepPreviousData: true, // ✅ pagination smooth
  });
};
