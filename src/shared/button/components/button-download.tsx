import IconDownload from '@/assets/icons/download.svg';
import { cn } from '@/core/utils/class.utils';
import ButtonEID from '..';
import { ButtonActionProps } from '../utils/model';

const ButtonDownload = ({ isLoading, className, label, icon, ...props }: ButtonActionProps) => {
  return (
    <ButtonEID
      {...props}
      isLoading={isLoading}
      variant={'outline-primary'}
      className={cn('px-4 py-2 w-fit flex', className)}
    >
      <img src={icon ? icon : IconDownload} />
      {label ? label : 'Download'}
    </ButtonEID>
  );
};

export default ButtonDownload;
