import usePagination from '@/core/hooks/use-pagination';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams, getPaginationHeaders } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';
import { IMasterCategory } from '../utils/model';

export default function useMasterCategory() {
  const { PageNumber, PageSize, SearchTerm, setSearchTerm, setPageNumber, setPageSize } =
    usePagination();

  const {
    data,
    isLoading: isLoadingMasterCategory,
    isError: isErrorMasterCategory,
    refetch: refetchMasterCategory,
  } = useQuery({
    queryKey: [
      createUrlWithQueryParams('/Categories', {
        PageNumber,
        PageSize,
        SearchTerm,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      return await axios.get<HTTPResponse<IMasterCategory[]>>(queryKey[0]);
    },
  });

  const pagination = getPaginationHeaders(data);

  return {
    dataMasterCategory: data?.data?.data,
    isLoadingMasterCategory,
    isErrorMasterCategory,
    refetchMasterCategory,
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
