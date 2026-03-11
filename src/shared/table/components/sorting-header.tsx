import React from "react";
import IconAsc from "@/Assets/icons/asc.svg";
import { cn } from "@/core/utils/class.utils";
import { useState } from "react";
import { SortingHeader } from "../utils/models";

const SortingHeader = ({ label, onClick }: SortingHeader) => {
  const [isAsc, setIsAsc] = useState(false);

  const clickHandler = () => {
    onClick?.();
    setIsAsc((prev) => !prev);
  };
  
  return (
    <div
      className="hover:cursor-pointer items-center w-full flex gap-1.5"
      onClick={clickHandler}
    >
      <p className="font-bold text-base text-grey-500 dark:text-neutral-50">{label}</p>
      <img
        src={IconAsc}
        alt="icon-asc"
        className={cn(
          "size-4 mt-0.5 hover:opacity-60 transition-all duration-300 ease-in-out",
          {
            "rotate-180": isAsc,
          }
        )}
      />
    </div>
  );
};

export default SortingHeader;
