import { cn } from '@/core/utils/class.utils';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';

const NavbarTime = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return function cleanup() {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="flex items-center">
      <h4 className={cn('text-xl font-normal text-grey-300 dark:text-neutral-50')}>
        {`${dayjs(date).format('dddd, D MMM YYYY').toUpperCase()}`}
      </h4>
      <svg
        className="mx-2"
        xmlns="http://www.w3.org/2000/svg"
        width="2"
        height="22"
        viewBox="0 0 2 22"
        fill="none"
      >
        <path d="M1 21.5L1 0.5" stroke="#3D3E42" strokeWidth="2" />
      </svg>
      <h4 className={cn('bg-transparent text-2xl text-grey-300 dark:text-neutral-500 font-bold')}>
        {dayjs(date).format('HH:mm:ss')}
      </h4>
    </div>
  );
};

export default NavbarTime;
