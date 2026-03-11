import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IProductApplicationBody } from '../utils/model';

export default function useApplicationMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addApplication, isPending: isPendingAddApplication } = useMutation({
    mutationFn: (body: IProductApplicationBody) => {
      return axios.post<HTTPResponse<string>>('/Application', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Application',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Application',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: editApplication, isPending: isPendingEditApplication } = useMutation({
    mutationFn: (body: IProductApplicationBody) => {
      return axios.put(`/Application/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit Application',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit Application',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  return {
    addApplication,
    isPendingAddApplication,
    editApplication,
    isPendingEditApplication,
  };
}
