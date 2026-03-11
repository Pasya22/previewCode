import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams } from '@/core/utils/global.utils';
import { IProduct } from '@/pages/Product/utils/model';
import { useQuery } from '@tanstack/react-query';

export default function useFetchProductById(id: string) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      createUrlWithQueryParams(`/Products/Get-Product`, {
        id: id,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      return await axios.get<HTTPResponse<IProduct>>(queryKey[0]);
    },
  });

  return {
    dataProductById: data?.data?.data ?? null,
    isErrorProductById: isError,
    isLoadingProductById: isLoading,
    refetchProductById: refetch,
  };
}
