import ButtonEID from '../button';
import { useModalHandleContext, useModalValueContext } from './context';

const ModalFooter = () => {
  const { onCancel, onOk } = useModalHandleContext();
  const { cancelText, okText, isLoading, type, disabled } = useModalValueContext();

  return (
    <div className="pt-5 flex justify-end items-center gap-2 border-t border-t-grey-200 noDrag">
      <ButtonEID disabled={disabled} type="button" variant={'secondary'} onClick={onCancel}>
        {cancelText}
      </ButtonEID>
      <ButtonEID isLoading={isLoading} disabled={disabled} variant={type} onClick={onOk}>
        {okText}
      </ButtonEID>
    </div>
  );
};

export default ModalFooter;
