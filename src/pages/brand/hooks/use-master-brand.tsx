import usePagination from '@/core/hooks/use-pagination';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams, getPaginationHeaders } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';
import { IMasterBrand } from '../utils/model';

export default function useMasterBrand() {
  const { PageNumber, PageSize, SearchTerm, setSearchTerm, setPageNumber, setPageSize } =
    usePagination();

  const {
    data,
    isLoading: isLoadingMasterBrand,
    isError: isErrorMasterBrand,
    refetch: refetchMasterBrand,
  } = useQuery({
    queryKey: [
      createUrlWithQueryParams('/Brand', {
        PageNumber,
        PageSize,
        SearchTerm,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      return await axios.get<HTTPResponse<IMasterBrand[]>>(queryKey[0]);
    },
  });

  const pagination = getPaginationHeaders(data);

  return {
    dataMasterBrand: data?.data?.data,
    isLoadingMasterBrand,
    isErrorMasterBrand,
    refetchMasterBrand,
    pagination,
    PageNumber,
    PageSize,
    SearchTerm,
    filters: {
      setSearchTerm,
      setPageNumber,
      setPageSize,
    },
  };
}
