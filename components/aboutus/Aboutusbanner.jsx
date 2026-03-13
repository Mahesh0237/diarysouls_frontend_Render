"use client";
import React from "react";
import aboutusbanner from "@/public/assets/aboutus_banner.png";
import { Button } from "@nayeshdaggula/tailify";
import { useUserDetails } from "../zustand/useUserDetails";
import Link from "next/link";
function Aboutusbanner() {
  const isLogged = useUserDetails(state => state.isLogged);
  const linkHref = isLogged ? '/myaccount/diary' : '/register';

  return (
    <div
      className="px-[3.3vw] py-[8vh] w-full mx-auto h-fit bg-[#FAFAFA] space-y-[2vh] flex flex-col md:gap-0 gap-1 items-center justify-center"
      style={{
        backgroundImage: `url(${aboutusbanner.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "45vh",
      }}
    >
      <p className="text-[22px] lg:text-[42px] 2xl:text-[44px] 3xl:text-[48px] 4xl:text-[52px] text-[#FFFFFF] md:font-[800] font-[600] leading-tight">
        Welcome to Diary Souls
      </p>
      <p className="text-[#FFFFFf]/60 font-manrope text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px] text-center font-[400]">
        Our trusted companion for capturing thoughts, ideas, and memories in a
        digital diary.
      </p>
      <div className="flex md:space-x-[1.5vw] space-x-[2vw]">
        <Link
          href={linkHref}
          className="flex items-center justify-center h-9 2xl:h-11 font-inter text-[12px] md:text-[12px] lg:text-[13px] 2xl:text-[15px] 3xl:text-[16px] 4xl:text-[17px] bg-white text-black px-[5vw] md:px-[2vw] py-[2vw] md:py-[0.5vw] rounded-[5px] hover:bg-gray-100 transition-colors duration-200"
        >
          Start Writing Today
        </Link>
        <Button className="!h-9 2xl:!h-11 !px-[1.5vw] !py-[0.5vw] inline-block font-inter !text-[12px] md:!text-[12px] lg:!text-[13px] 2xl:!text-[15px] 3xl:!text-[16px] 4xl:!text-[17px] hover:!bg-[#FFFFFF] hover:!text-[#000000] bg-transparent text-[#ffffff] border-[1px] border-[#FFF] rounded-[5px]">
          Learn More
        </Button>
      </div>
    </div>
  );
}

export default Aboutusbanner;
