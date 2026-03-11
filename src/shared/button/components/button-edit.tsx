import { cn } from '@/core/utils/class.utils';
import IconPencil from '@/shared/icon/pencil';
import ButtonEID from '..';
import { ButtonActionProps } from '../utils/model';

const ButtonEdit = ({ className, ...props }: ButtonActionProps) => {
  return (
    <ButtonEID
      {...props}
      className={cn(
        'size-8 bg-yellow-100 rounded border border-yellow-700',
        className,
      )}
      size={'icon'}
      variant={'transparent'}
    >
      <IconPencil mode='yellow' width={20} height={20} />
    </ButtonEID>
  );
};

export default ButtonEdit;
