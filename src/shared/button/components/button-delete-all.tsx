import { cn } from '@/core/utils/class.utils';
import IconDeleteRed from '@/shared/icon/delete-red';
import ButtonEID from '..';
import { ButtonDeleteProps } from '../utils/model';

// import IconTrash from '@/assets/icons/delete-icon.svg';

export const ButtonDeleteAll = ({ className, ...props }: ButtonDeleteProps) => {
  return (
    <ButtonEID {...props} size={'small'} className={cn('', className)} variant={'outline-danger'}>
      {/* <img src={IconTrash} alt="" /> */}
      <IconDeleteRed width={18} height={18} disabled={props.disabled} />
      {props.children}
    </ButtonEID>
  );
};
