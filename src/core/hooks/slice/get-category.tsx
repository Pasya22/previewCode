import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';

type ICategory = {
  id: string;
  name: string;
  brandId: string;
  brandName: string;
  subCategories: {
    id: string;
    name: string;
    totalProducts: number;
    products: [];
  }[];
};

export default function useFetchCategory(brandId: string) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      createUrlWithQueryParams(`/Categories/List-Category`, {
        brandId: brandId,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      if (brandId) {
        return await axios.get<HTTPResponse<ICategory[]>>(queryKey[0]);
      }
    },
  });

  return {
    dataCategory: data?.data?.data ?? [],
    isErrorCategory: isError,
    isLoadingCategory: isLoading,
    refetchCategory: refetch,
  };
}
