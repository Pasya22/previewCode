import { OpenMessageConfig } from '@/core/models/use-message.types';
import Alert from '@/shared/alert/index';
import { message } from 'antd';
import { useRef } from 'react';

const useMessage = () => {
  const [messageApi, contextHolder] = message.useMessage({
    duration: 2,
    maxCount: 1,
  });

  const keySelf = useRef(Date.now()).current;

  const onClose = () => {
    messageApi.destroy(keySelf);
  };

  const openMessage = ({
    mode,
    action,
    message,
    title,
    key = keySelf,
    ...config
  }: OpenMessageConfig) => {
    messageApi.open({
      ...config,
      key,
      content: (
        <Alert mode={mode} action={action} title={title} message={message} onClose={onClose} />
      ),
      style: { marginLeft: '50vw' },
    });
  };

  const closeMessage = (key: string) => {
    messageApi.destroy(key);
  };

  return {
    contextHolder,
    openMessage,
    closeMessage,
  };
};

export default useMessage;
