import useJwt from '@/core/hooks/use-jwt';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { createUrlWithQueryParams } from '@/core/utils/global.utils';
import { useQuery } from '@tanstack/react-query';

export interface SidebarServer {
  id: string;
  name: string;
  path: string;
  image: string;
  parent_id: string;
  is_parent?: boolean;
  is_have_component?: boolean;
}

export interface ISidebarServer extends SidebarServer {
  user_id: string;
  permissions?: string[];
  section_id: string;
  update_at: string;
  created_at: string;
  child: Partial<SidebarServer>[];
}

export interface useSidebarProps {
  dis?: boolean;
  section_id: string;
  search?: string;
}

export default function useSidebar({ section_id, dis, search }: useSidebarProps) {
  const { user_id } = useJwt();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      createUrlWithQueryParams(`/sidebar/${user_id}`, {
        sectionId: section_id,
        searchTerm: search,
      }),
    ],
    queryFn: ({ queryKey }) => {
      return axios.get<HTTPResponse<ISidebarServer[]>>(queryKey[0]);
    },
    select: (data) => {
      return {
        dataSidebar: data.data.data,
        length: data.data.data.length,
      };
    },
    enabled: dis,
  });

  return {
    dataSidebar: data?.dataSidebar,
    isLoadingSidebar: isLoading,
    isErrorSidebar: isError,
    refetchSidebar: refetch,
    length: data?.length ?? 0,
  };
}
