import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IMasterCategory, IMasterCategoryBody } from '../utils/model';

export default function useMasterCategoryMutation() {
  const { openMessage } = useMessageContext();
  const {
    mutateAsync: addCategory,
    isSuccess: isSuccessAddCategory,
    isError: isErrorAddCategory,
    isPending: isPendingAddCategory,
  } = useMutation({
    mutationFn: (body: IMasterCategoryBody) =>
      axios.post<HTTPResponse<IMasterCategory>>('/Categories', {
        ...body,
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Add Category',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Add Category',
      });
    },
  });

  const {
    mutateAsync: editCategory,
    isSuccess: isSuccessEditCategory,
    isError: isErrorEditCategory,
    isPending: isPendingEditCategory,
  } = useMutation({
    mutationFn: (body: IMasterCategoryBody) =>
      axios.put<HTTPResponse<IMasterCategory>>(`/Categories`, {
        ...body,
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Edit Category',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Edit Category',
      });
    },
  });

  const {
    mutateAsync: deleteCategory,
    isSuccess: isSuccessDeleteCategory,
    isError: isErrorDeleteCategory,
    isPending: isPendingDeleteCategory,
  } = useMutation({
    mutationFn: (id: string) => axios.delete<HTTPResponse<IMasterCategory>>(`/Categories/${id}`),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Delete Category',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Delete Category',
      });
    },
  });

  const {
    mutateAsync: deleteManyCategory,
    isSuccess: isSuccessDeleteManyCategory,
    isError: isErrorDeleteManyCategory,
    isPending: isPendingDeleteManyCategory,
  } = useMutation({
    mutationFn: (ids: string[]) =>
      axios.delete<HTTPResponse<IMasterCategory>>(`/Categories/bulk-delete`, {
        data: {
          categoryIds: ids,
        },
      }),
    onSuccess: () => {
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Delete Categories',
      });
    },
    onError: () => {
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error Delete Categories',
      });
    },
  });

  return {
    addCategory,
    isSuccessAddCategory,
    isErrorAddCategory,
    isPendingAddCategory,
    editCategory,
    isSuccessEditCategory,
    isErrorEditCategory,
    isPendingEditCategory,
    deleteCategory,
    isSuccessDeleteCategory,
    isErrorDeleteCategory,
    isPendingDeleteCategory,
    deleteManyCategory,
    isSuccessDeleteManyCategory,
    isErrorDeleteManyCategory,
    isPendingDeleteManyCategory,
  };
}
