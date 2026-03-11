import { ACCESS_TOKEN } from '@/core/constant/config.constant';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginBackground from './components/login-background';
import LoginBanner from './components/login-banner';
import LoginForm from './components/login-form';

const Login = () => {
  const navigate = useNavigate();
  useEffect(() => {
    //   document.getElementsByTagName('html')[0].classList = 'dark';
    if (Cookies.get(ACCESS_TOKEN)) {
      navigate('/product');
    }
  }, []);

  return (
    <div className="w-full relative h-screen flex justify-center overflow-hidden items-center">
      <LoginBackground />
      <div className="w-[600px] z-50 h-[572.83px] rounded-[16px] p-[32px] gap-y-[48px] flex flex-col items-center justify-start bg-white">
        <LoginBanner />
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
