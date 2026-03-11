import { useMessageContext } from '@/core/hooks/use-message-context';
import { HTTPResponse } from '@/core/models/http.types';
import axios from '@/core/utils/axios.utils';
import { useMutation } from '@tanstack/react-query';
import { IBasicInfoProductBody, IProduct } from '../utils/model';

export default function useBasicInfoMutation() {
  const { openMessage } = useMessageContext();
  const { mutateAsync: addBasicInfo, isPending: isPendingAddBasicInfo } = useMutation({
    mutationFn: (body: IBasicInfoProductBody) => {
      return axios.post<HTTPResponse<IProduct>>('/BasicInfo', body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Add Basic Info',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Add Basic Info',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  const { mutateAsync: editBasicInfo, isPending: isPendingEditBasicInfo } = useMutation({
    mutationFn: (body: IBasicInfoProductBody) => {
      return axios.put(`/BasicInfo/${body.id}`, body);
    },
    onSuccess: () => {
      openMessage({
        message: 'Success Edit Basic Info',
        mode: 'success',
        title: 'Success',
      });
    },
    onError: () => {
      openMessage({
        message: 'Error Edit Basic Info',
        mode: 'danger',
        title: 'Error',
      });
    },
  });

  return {
    addBasicInfo,
    isPendingAddBasicInfo,
    editBasicInfo,
    isPendingEditBasicInfo,
  };
}
