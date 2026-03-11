import { cn } from '@/core/utils/class.utils';
// import IconTrash from '@/shared/icon/trash';
import ButtonEID from '..';
import { ButtonDeleteProps } from '../utils/model';
import IconTrash from '@/assets/icons/delete-icon.svg';


const ButtonDelete = ({ className, ...props }: ButtonDeleteProps) => {
  return (
    <ButtonEID
      {...props}
      size={'icon'}
      className={cn(className, 'bg-red-100 size-8 dark:bg-red-500 rounded border border-red-700')}
      variant={'danger'}
    >
      {/* <IconTrash mode={'red'} width={20} height={20} /> */}
      <img src={IconTrash} alt="" />
    </ButtonEID>
  );
};

export default ButtonDelete;
