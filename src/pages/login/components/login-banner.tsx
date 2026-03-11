import Logo from '@/shared/icon/logo';

const LoginBanner = () => {
  return (
    <div className="w-full flex flex-col items-center gap-[24px]">
      <Logo mode={'default'} className="w-[78.51px] h-[46.83px]" />
      <div className="flex flex-col items-center">
        <h2 className="text-3xl text-center font-bold w-full">Admin Product Catalog Login</h2>
        <h4 className="text-xl font-normal dark:text-grey-100 text-center">
          Log in to manage your product catalog.
        </h4>
      </div>
    </div>
  );
};

export default LoginBanner;
