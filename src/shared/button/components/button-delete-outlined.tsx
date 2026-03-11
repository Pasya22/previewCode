import IconDeleteOutlined from '@/assets/icons/trash-outline.svg';
import { cn } from '@/core/utils/class.utils';
import ButtonEID from '..';

interface ButtonDeleteOutlinedProps {
  onClick: VoidFunction;
  width?: number;
  height?: number;
  className?: string;
}

const ButtonDeleteOutlined = ({ onClick, className, height, width }: ButtonDeleteOutlinedProps) => {
  return (
    <ButtonEID
      type="button"
      size={'icon'}
      variant={'transparent'}
      className={cn('size-8 rounded bg-transparent dark:bg-transparent', className)}
      onClick={onClick}
    >
      <img src={IconDeleteOutlined} width={width ?? 20} height={height ?? 20} />
    </ButtonEID>
  );
};

export default ButtonDeleteOutlined;
