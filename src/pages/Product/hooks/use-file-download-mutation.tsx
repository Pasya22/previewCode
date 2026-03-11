import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IProductUploadFileBody } from '../utils/model';

export default function useFileDownloadMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addFileUpload, isPending: isPendingAddFileUpload } = useMutation({
    mutationFn: (body: IProductUploadFileBody) => {
      return axios.post<HTTPResponse<string>>('/Download/metadata', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Technical Data',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Technical Data',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: editFileUpload, isPending: isPendingEditFileUpload } = useMutation({
    mutationFn: (body: IProductUploadFileBody) => {
      return axios.put(`/Download`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit FileUpload',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit FileUpload',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: uploadFile, isPending: isPendingUploadFile } = useMutation({
    mutationFn: async (body: FormData) =>
      await axios.post<HTTPResponse<string>>('/Download/FileCreate', body, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }),
    onSuccess: () =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Upload File',
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Upload File',
      }),
  });

  const { mutateAsync: deleteFile, isPending: isPendingDeleteFile } = useMutation({
    mutationFn: async (fileUrls: string) =>
      await axios.delete<HTTPResponse<string>>('/Download/delete', {
        params: { fileUrls },
      }),
    onSuccess: (response) =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: response.data.messages[0],
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Delete File',
      }),
  });
  return {
    addFileUpload,
    editFileUpload,
    uploadFile,
    deleteFile,
    isPendingAddFileUpload,
    isPendingEditFileUpload,
    isPendingUploadFile,
    isPendingDeleteFile,
  };
}
