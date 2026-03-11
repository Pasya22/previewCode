import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IMasterBrand, IMasterBrandBody } from '../utils/model';

export default function useMasterBrandMutation() {
  const { openMessage } = useMessageContext();
  const {
    mutateAsync: addBrand,
    isSuccess: isSuccessAddBrand,
    isError: isErrorAddBrand,
    isPending: isPendingAddBrand,
  } = useMutation({
    mutationFn: (body: IMasterBrandBody) =>
      axios.post<HTTPResponse<IMasterBrand>>('/Brand', {
        ...body,
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Add Brand',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Add Brand',
      });
    },
  });

  const {
    mutateAsync: editBrand,
    isSuccess: isSuccessEditBrand,
    isError: isErrorEditBrand,
    isPending: isPendingEditBrand,
  } = useMutation({
    mutationFn: (body: IMasterBrandBody) =>
      axios.put<HTTPResponse<IMasterBrand>>(`/Brand`, {
        ...body,
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Edit Brand',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Edit Brand',
      });
    },
  });

  const {
    mutateAsync: deleteBrand,
    isSuccess: isSuccessDeleteBrand,
    isError: isErrorDeleteBrand,
    isPending: isPendingDeleteBrand,
  } = useMutation({
    mutationFn: (id: string) => axios.delete<HTTPResponse<IMasterBrand>>(`/Brand/${id}`),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Delete Brand',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Delete Brand',
      });
    },
  });

  const {
    mutateAsync: deleteManyBrand,
    isSuccess: isSuccessDeleteManyBrand,
    isError: isErrorDeleteManyBrand,
    isPending: isPendingDeleteManyBrand,
  } = useMutation({
    mutationFn: (ids: string[]) =>
      axios.delete<HTTPResponse<IMasterBrand>>(`/Brand/many-delete`, {
        data: {
          brandIds: ids,
        },
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Delete Brands',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Delete Brands',
      });
    },
  });

  return {
    addBrand,
    isSuccessAddBrand,
    isErrorAddBrand,
    isPendingAddBrand,
    editBrand,
    isSuccessEditBrand,
    isErrorEditBrand,
    isPendingEditBrand,
    deleteBrand,
    isSuccessDeleteBrand,
    isErrorDeleteBrand,
    isPendingDeleteBrand,
    deleteManyBrand,
    isSuccessDeleteManyBrand,
    isErrorDeleteManyBrand,
    isPendingDeleteManyBrand,
  };
}
