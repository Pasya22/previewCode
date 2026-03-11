import { ACCESS_TOKEN } from '@/core/constant/config.constant';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LayoutContentEID from './components/layout-content';
import LayoutFooterEID from './components/layout-footer';
import LayoutNavbar from './components/layout-navbar';
import LayoutSidebar from './components/layout-sidebar';

function Layout() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!Cookies.get(ACCESS_TOKEN)) {
      navigate('/login');
    }
  }, []);
  return (
    <div className="relative w-full min-h-screen flex flex-col">
      <LayoutSidebar />
      <LayoutNavbar />
      <LayoutContentEID />
      <LayoutFooterEID />
    </div>
  );
}

export default Layout;
