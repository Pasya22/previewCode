import { useMessageContext } from '@/core/hooks/use-message-context';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { HTTPResponse } from '../models/http.types';

export default function useUploadImage() {
  const { openMessage } = useMessageContext();
  const {
    mutateAsync: uploadImage,
    isPending: isPendingUploadImage,
    isError: isErrorUploadImage,
    isSuccess: isSuccessUploadImage,
  } = useMutation({
    mutationFn: async (body: FormData) =>
      await axios.post<HTTPResponse<string>>('/Images', body, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }),
    onSuccess: (response) => (
      openMessage({
        mode: 'success',
        title: 'Success',
        message: response.data.messages[0],
      })
    ),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Upload Image',
      }),
  });

  const {
    mutateAsync: deleteImage,
    isPending: isPendingDeleteImage,
    isError: isErrorDeleteImage,
    isSuccess: isSuccessDeleteImage,
  } = useMutation({
    mutationFn: async (imageUrl: string) =>
      await axios.delete<HTTPResponse<string>>('/Images/delete', {
        params: { imageUrl },
      }),
    onSuccess: (response) => (
      openMessage({
        mode: 'success',
        title: 'Success',
        message: response.data.messages[0],
      })
    ),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Delete Image',
      }),
  });

  return {
    uploadImage,
    isPendingUploadImage,
    isErrorUploadImage,
    isSuccessUploadImage,
    deleteImage,
    isPendingDeleteImage,
    isErrorDeleteImage,
    isSuccessDeleteImage,
  };
}
