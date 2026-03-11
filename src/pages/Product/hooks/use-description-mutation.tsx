import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IProductDescriptionBody } from '../utils/model';

export default function useDescriptionMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addDescription, isPending: isPendingAddDescription } = useMutation({
    mutationFn: (body: IProductDescriptionBody) => {
      return axios.post<HTTPResponse<string>>('/Description', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Description',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Description',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: editDescription, isPending: isPendingEditDescription } = useMutation({
    mutationFn: (body: IProductDescriptionBody) => {
      return axios.put(`/Description/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit Description',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit Description',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  return {
    addDescription,
    isPendingAddDescription,
    editDescription,
    isPendingEditDescription,
  };
}
