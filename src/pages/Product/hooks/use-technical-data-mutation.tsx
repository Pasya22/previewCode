import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IProductTechnicalDataBody, UploadFileResponse } from '../utils/model';

export default function useTechnicalDataMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addTechnicalData, isPending: isPendingAddTechnicalData } = useMutation({
    mutationFn: (body: IProductTechnicalDataBody) => {
      return axios.post<HTTPResponse<string>>('/TechnicalData', body);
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

  const { mutateAsync: editTechnicalData, isPending: isPendingEditTechnicalData } = useMutation({
    mutationFn: (body: IProductTechnicalDataBody) => {
      return axios.put(`/TechnicalData/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit TechnicalData',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit TechnicalData',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: uploadExcel, isPending: isPendingUploadExcel } = useMutation({
    mutationFn: async (body: FormData) =>
      await axios.post<UploadFileResponse>('/TechnicalData/upload-csv', body, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }),
    onSuccess: () =>
      openMessage({
        mode: 'success',
        title: 'Success',
        message: 'Success Upload Excel',
      }),
    onError: () =>
      openMessage({
        mode: 'danger',
        title: 'Error',
        message: 'Error to Upload Excel',
      }),
  });

  const { mutateAsync: deleteExcel, isPending: isPendingDeleteExcel } = useMutation({
    mutationFn: async (imageUrl: string) =>
      await axios.delete<HTTPResponse<string>>('/Excels/delete', {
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
        message: 'Error to Delete Excel',
      }),
  });

  return {
    addTechnicalData,
    editTechnicalData,
    uploadExcel,
    deleteExcel,
    isPendingAddTechnicalData,
    isPendingEditTechnicalData,
    isPendingUploadExcel,
    isPendingDeleteExcel,
  };
}
