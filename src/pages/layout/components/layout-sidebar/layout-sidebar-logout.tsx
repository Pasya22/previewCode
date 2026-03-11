import { ACCESS_TOKEN, REFRESH_TOKEN, ROLE, USERNAME } from '@/core/constant/config.constant';
import IconLogout from '@/shared/icon/logout';
import SidebarList from '@/shared/sidebar/components/sidebar-list';
import Cookies from 'js-cookie';

const SidebarLogout = () => {
  const handleClickLogout = () => {
    Cookies.remove(ACCESS_TOKEN);
    Cookies.remove(REFRESH_TOKEN);
    Cookies.remove(USERNAME);
    Cookies.remove(ROLE);
  };
  return (
    <SidebarList
      item={{ name: 'Logout', Image: IconLogout, path: '/login' }}
      isChild={false}
      className="absolute bottom-0"
      onClick={handleClickLogout}
      isDescendant={false}
      isDropdown={false}
      level={0}
      permissions={[]}
    />
  );
};

export default SidebarLogout;
