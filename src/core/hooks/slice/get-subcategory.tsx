import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';

type ISubCategory = {
  id: string;
  name: string;
  totalProducts: number;
  products: [];
};

export default function useFetchSubCategory(categoryId: string) {
  const { data, isLoading, isError } = useQuery({
    queryKey: [
      createUrlWithQueryParams(`subcategories/Get-CategoryId`, {
        categoryId: categoryId,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      if (categoryId) {
        return await axios.get<HTTPResponse<ISubCategory[]>>(queryKey[0]);
      }
    },
  });

  return {
    dataSubCategory: data?.data?.data ?? [],
    isErrorSubCategory: isError,
    isLoadingSubCategory: isLoading,
  };
}
