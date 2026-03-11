import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IProductUploadVideoBody } from '../utils/model';

export default function useUploadVideoMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addVideoUpload, isPending: isPendingAddVideoUpload } = useMutation({
    mutationFn: (body: IProductUploadVideoBody) => {
      return axios.post<HTTPResponse<string>>('/Video/VideoData', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Video Upload',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Video Upload',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: editVideoUpload, isPending: isPendingEditVideoUpload } = useMutation({
    mutationFn: (body: IProductUploadVideoBody) => {
      return axios.put(`/Video/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit Video Upload',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit Video Upload',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: uploadVideo, isPending: isPendingUploadVideo } = useMutation({
    mutationFn: async (body: FormData) =>
      await axios.post<HTTPResponse<string>>('/Video/create', body, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }),
    onSuccess: () =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Upload Video',
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Upload Video',
      }),
  });

  const { mutateAsync: deleteVideo, isPending: isPendingDeleteVideo } = useMutation({
    mutationFn: async (imageUrl: string) =>
      await axios.delete<HTTPResponse<string>>('/Videos/delete', {
        params: { imageUrl },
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
        message: 'Error to Delete Video',
      }),
  });

  return {
    addVideoUpload,
    editVideoUpload,
    uploadVideo,
    deleteVideo,
    isPendingAddVideoUpload,
    isPendingEditVideoUpload,
    isPendingDeleteVideo,
    isPendingUploadVideo,
  };
}
