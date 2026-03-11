import Shade from '@/assets/images/shade-login.png';

const LoginBackground = () => {
  return (
    <>
      <img src={Shade} alt="" className="absolute -bottom-[90vh] -left-1/3" />
      <img src={Shade} alt="" className="absolute -top-[90vh] -right-1/3" />
    </>
  );
};

export default LoginBackground;
