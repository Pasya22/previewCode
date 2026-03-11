import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';

type IBrand = {
  id: string;
  name: string;
};

export default function useFetchBrand() {
  const { data, isLoading, isError } = useQuery({
    queryKey: [createUrlWithQueryParams('/Brand/List-Brand', {})],
    queryFn: async ({ queryKey }) => {
      return await axios.get<HTTPResponse<IBrand[]>>(queryKey[0]);
    },
  });

  return {
    dataBrand: data?.data?.data ?? [],
    isErrorBrand: isError,
    isLoadingBrand: isLoading,
  };
}
