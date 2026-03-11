import IconPlus from '@/assets/icons/plus.svg';
import { cn } from '@/core/utils/class.utils';
import ButtonEID from '..';
import { ButtonActionProps } from '../utils/model';

const ButtonAdd = ({ variant, className, label, size, ...props }: ButtonActionProps) => {
  return (
    <ButtonEID
      {...props}
      size={size}
      variant={variant ? variant : 'primary'}
      className={cn('min-w-fit flex gap-2 justify-center items-center px-4', className)}
    >
      <img src={IconPlus} width={16} height={16} />
      {size === 'icon' ? '' : label ? label : 'Tambahkan Data'}
    </ButtonEID>
  );
};

export default ButtonAdd;
