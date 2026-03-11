import { Skeleton } from 'antd';

const Loader = () => {
  return (
    <div className="w-full h-[90vh] flex flex-col justify-center items-center gap-40">
      <Skeleton active paragraph />
      <Skeleton active paragraph />
      <Skeleton active paragraph />
    </div>
  );
};

export default Loader;
