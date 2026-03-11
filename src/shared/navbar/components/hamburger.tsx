import { cn } from '@/core/utils/class.utils';

interface Hamburger {
  open: boolean;
  onClick: () => void;
}

const Hamburger = ({ open, onClick }: Hamburger) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'grid place-content-center w-10 h-10 p-3 mx-auto hover:cursor-pointer',
        open ? 'hamburger-toggle' : '',
      )}
    >
      <div className="w-6 h-0.5 bg-grey-300 rounded-full transition-all duration-150 before:content-[''] before:absolute before:w-6 before:h-0.5 before:bg-grey-300 before:rounded-full before:-translate-y-2 before:transition-all before:duration-150 after:content-[''] after:absolute after:w-6 after:h-0.5 after:bg-grey-300 after:rounded-full after:translate-y-2 after:transition-all after:duration-150"></div>
    </div>
  );
};

export default Hamburger;
