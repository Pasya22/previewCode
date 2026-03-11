import { useAppSelector } from '@/core/store/hooks';
import { cn } from '@/core/utils/class.utils';
import { CommonTextColorVariants } from '@/core/variants/global.variant';

const LayoutFooter = () => {
  const { isOpen, show } = useAppSelector((state) => state.sidebar);
  return (
    <footer
      className={cn(
        CommonTextColorVariants(),
        show ? (isOpen ? 'ml-[15%]' : 'ml-[10%]') : 'ml-0',
        `absolute bottom-0 text-sm pl-3 pt-2 transition-all duration-300`,
      )}
    >
      Copyright © 2024 PT. Electrindo Inti Dinamika
    </footer>
  );
};

export default LayoutFooter;
