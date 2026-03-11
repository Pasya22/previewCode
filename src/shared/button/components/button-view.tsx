import { cn } from '@/core/utils/class.utils';
import IconEye from '@/shared/icon/eye';
import ButtonEID from '..';
import { ButtonActionProps } from '../utils/model';

const ButtonView = ({ className, ...props }: ButtonActionProps) => {
  return (
    <ButtonEID
      {...props}
      size={'icon'}
      variant={'info'}
      className={cn(
        className,
        'bg-blue-100 enabled:hover:bg-blue-300 dark:bg-blue-800 dark:hover:bg-blue-700',
      )}
    >
      <IconEye width={20} height={20} mode={'blue'} />
    </ButtonEID>
  );
};

export default ButtonView;
