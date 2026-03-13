"use client";
import { Button } from "@nayeshdaggula/tailify";
import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import React from "react";
import { useUserDetails } from "../zustand/useUserDetails";

function Letsstartwriting() {
  const isLogged = useUserDetails(state => state.isLogged);
  const linkHref = isLogged ? '/myaccount/diary' : 'register'
 
  return (
    <div className="px-[3.3vw] py-[8vh] w-full mx-auto h-fit bg-[#044093] space-y-[2vh] flex flex-col items-center justify-center">
      <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 gap-6">
        <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[18px]">
          <p className="flex-grow-0 flex-shrink-0 md:font-bold font-semibold text-center capitalize text-white text-[22px] lg:text-[42px] 2xl:text-[44px] 3xl:text-[48px] 4xl:text-[52px]">
            Let's Get Started
          </p>
          <p className="flex-grow-0 flex-shrink-0 md:text-base text-sm text-center text-white/75 2xl:text-[22px] 3xl:text-[26px] 4xl:text-[30px] ">
            Join our growing community of diary enthusiasts today!
          </p>
        </div>
        <Link href={linkHref} className="flex w-full items-center justify-center sm:w-fit !h-9 2xl:!h-11 font-inter text-[13px] md:text-[14px] 2xl:!text-[15px] 3xl:!text-[16px] 4xl:!text-[17px] !bg-[#FFB200] !text-[#000] px-4 py-[0.5vw] rounded-[5px]">
          {isLogged ? 'My Account': 'Join us Now'}
          <IconArrowRight
            color="#000"
            strokeWidth={1.5}
            className="inline-block pl-[0.5vw] 2xl:h-10 2xl:w-10"
          />
        </Link>
      </div>
    </div>
  );
}

export default Letsstartwriting;
