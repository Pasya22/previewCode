import { useAppDispatch, useAppSelector } from '@/core/store/hooks';
import { setShowSidebar } from '@/core/store/slice/sidebar.slice';
import { cn } from '@/core/utils/class.utils';
import Hamburger from './hamburger';
import NavbarLogo from './navbar-logo';

const NavbarBrand = () => {
  const dispatch = useAppDispatch();
  const { show } = useAppSelector((state) => state.sidebar);
  const hamburgerClickHandler = () => {
    dispatch(setShowSidebar(!show));
  };
  return (
    <div className={cn(`flex items-center gap-2`)}>
      <Hamburger open={show} onClick={hamburgerClickHandler} />
      <NavbarLogo />
    </div>
  );
};

export default NavbarBrand;
