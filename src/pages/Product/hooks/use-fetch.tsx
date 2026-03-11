import useDateFilter from '@/core/hooks/use-date-filter';
import usePagination from '@/core/hooks/use-pagination';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams, getPaginationHeaders } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';
import { IProduct } from '../utils/model';

export default function useFetchProduct() {
  const { PageNumber, PageSize, SearchTerm, setPageNumber, setPageSize, setSearchTerm } =
    usePagination();

  const { End, Start, filters } = useDateFilter();
  const { setEnd, setStart } = filters;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      createUrlWithQueryParams('/products', {
        PageNumber,
        PageSize,
        SearchTerm,
        Start,
        End,
      }),
    ],
    queryFn: async ({ queryKey }) => {
      return await axios.get<HTTPResponse<IProduct[]>>(queryKey[0]);
    },
  });

  const pagination = getPaginationHeaders(data);

  return {
    dataProduct: data?.data?.data,
    isErrorProduct: isError,
    isLoadingProduct: isLoading,
    refetchProduct: refetch,
    pagination,
    Start,
    End,
    filter: {
      setPageNumber,
      setPageSize,
      setSearchTerm,
      setStart,
      setEnd,
    },
  };
}
