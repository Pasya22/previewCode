import { useMutation } from '@tanstack/react-query';
import { HTTPResponse } from '../models/http.types';
import axiosCdn from '../utils/axios-cdn.utils';
import { useMessageContext } from './use-message-context';

interface CDNResponse {
  file_url: string;
}

export default function useCDN() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: uploadFile, isPending: isPendingUploadFile } = useMutation({
    mutationFn: async (body: FormData) =>
      await axiosCdn.post<CDNResponse>('/upload/doc', body, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }),
    onSuccess: () =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success upload file to CDN',
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error upload file to CDN',
      }),
  });

  const { mutateAsync: deleteFile, isPending: isPendingDeleteFile } = useMutation({
    mutationFn: async (fileName: string) =>
      await axiosCdn.delete<HTTPResponse<string>>(`/delete/doc/${fileName}`),
    onSuccess: () =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success delete file from CDN',
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error delete file from CDN',
      }),
  });

  return {
    uploadFile,
    deleteFile,
    isPendingUploadFile,
    isPendingDeleteFile,
  };
}
