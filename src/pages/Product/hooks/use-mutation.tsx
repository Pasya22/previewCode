import { useMessageContext } from '@/core/hooks/use-message-context';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { AddProduct, EditProduct } from '../utils/model';

export default function useProductMutation() {
  const { openMessage } = useMessageContext();
  const {
    mutateAsync: addProduct,
    isPending: isPendingAddProduct,
    isSuccess: isSuccessAddProduct,
    isError: isErrorAddProduct,
  } = useMutation({
    mutationFn: (body: Partial<AddProduct>) => {
      return axios.post('/Products', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Product',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Product',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const {
    mutateAsync: editProduct,
    isPending: isPendingEditProduct,
    isSuccess: isSuccessEditProduct,
    isError: isErrorEditProduct,
  } = useMutation({
    mutationFn: (body: Partial<EditProduct>) => {
      return axios.put(`/Products/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit Product',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit Product',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const {
    mutateAsync: deleteProduct,
    isPending: isPendingDeleteProduct,
    isSuccess: isSuccessDeleteProduct,
    isError: isErrorDeleteProduct,
  } = useMutation({
    mutationFn: ({ id }: { id: string }) => {
      return axios.delete(`/Products/${id}`);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Delete Product',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Delete Product',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const {
    mutateAsync: deleteManyProduct,
    isPending: isPendingDeleteManyProduct,
    isSuccess: isSuccessDeleteManyProduct,
    isError: isErrorDeleteManyProduct,
  } = useMutation({
    mutationFn: (body: { productIds: string[] }) => {
      return axios.delete(`/Products/many-delete`, {
        data: body,
      });
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Delete Products',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Delete Products',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  return {
    addProduct,
    isPendingAddProduct,
    isSuccessAddProduct,
    isErrorAddProduct,
    editProduct,
    isPendingEditProduct,
    isSuccessEditProduct,
    isErrorEditProduct,
    deleteProduct,
    isPendingDeleteProduct,
    isSuccessDeleteProduct,
    isErrorDeleteProduct,
    deleteManyProduct,
    isPendingDeleteManyProduct,
    isSuccessDeleteManyProduct,
    isErrorDeleteManyProduct,
  };
}
