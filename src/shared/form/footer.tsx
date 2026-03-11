import { cn } from '@/core/utils/class.utils';
import Button from '../button';
import { FormFooterProps } from './types';

const FormFooter = ({
  submitText = 'Tambah Data',
  cancelText = 'Batal',
  isLoading,
  onCancel,
  disabled,
  onOk,
  className,
}: FormFooterProps) => {
  return (
    <div
      className={cn(
        'w-full pt-5 flex justify-end items-center gap-2 border-t border-t-grey-200',
        className,
      )}
    >
      <Button
        disabled={disabled}
        isLoading={isLoading}
        variant={'secondary'}
        type="button"
        onClick={onCancel}
      >
        {cancelText}
      </Button>
      <Button
        disabled={disabled}
        isLoading={isLoading}
        type={onOk ? 'button' : 'submit'}
        variant={'primary'}
        onClick={onOk}
      >
        {submitText}
      </Button>
    </div>
  );
};

export default FormFooter;
