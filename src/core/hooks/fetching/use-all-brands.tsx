import { HTTPResponse } from '@/core/models/http.types';
import { IMasterBrand } from '@/pages/brand/utils/model';
import { useQuery } from '@tanstack/react-query';

export default function useAllBrands() {
  const { data, isLoading, refetch } = useQuery<HTTPResponse<IMasterBrand[]>>({
    queryKey: ['/Brand/List-Brand'],
  });

  return {
    dataAllBrands: data?.data,
    isLoadingAllBrands: isLoading,
    refetchAllBrands: refetch,
  };
}
