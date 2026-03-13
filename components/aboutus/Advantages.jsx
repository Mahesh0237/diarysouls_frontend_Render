"use client";
import Image from "next/image";
import React from "react";
import advantages from "@/public/assets/advantages.png";
import advantages_stars from "@/public/assets/advantages_stars.svg";
import list_icon from "@/public/assets/list_icon.svg";
import { IconArrowRight } from "@tabler/icons-react";
import { useUserDetails } from "../zustand/useUserDetails";
import Link from "next/link";

function Advantages() {
  const isLogged = useUserDetails(state => state.isLogged);
  const linkHref = isLogged ? '/myaccount/diary' : '/register'
  return (
    <div className="px-[3.3vw] lg:px-[8vw] py-[8vh] w-full mx-auto bg-[#FAFAFA] space-y-[2vh] gap-[8%] flex items-center justify-center">
      <div className="w-full lg:basis-[45%] hidden lg:block space-y-[3vh] relative">
        <Image
          src={advantages}
          alt="Author image"
          className="w-fit h-[85vh] object-cover rounded-[256px]"
        />
        <Image
          src={advantages_stars}
          alt="Author image"
          className=" absolute right-0 top-0 w-fit h-fit object-cover rounded-[200px]"
        />
      </div>
      <div className="w-full lg:basis-[50%] space-y-[3vh]">
        <p className="text-center lg:text-start capitalize text-[20px] md:text-[36px] 2xl:text-[40px] 3xl:text-[44px] 4xl:text-[48px] text-[#141414] font-manrope md:font-[800] font-[600] leading-tight">
          Experience the Diary Souls Advantage{" "}
        </p>
        <p className="flex mx-auto lg:mx-0 text-center lg:text-start text-[#2B2B2B99] font-manrope text-[14px] md:text-[15px] 2xl:text-[17px] 3xl:text-[19px] 4xl:text-[23px] font-[500] leading-5 2xl:leading-12">
          Discover a platform designed to inspire creativity, protect your
          privacy, and make journaling effortless. With personalized tools,
          secure storage, and thoughtful features, Diary Souls empowers you to
          express yourself freely and focus on what truly matters
        </p>
        <div className="grid grid-cols-2 gap-6 pb-4 px-[8vw] lg:px-0">
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Discover the Difference
            </p>
          </div>
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Designed for Your Journey{" "}
            </p>
          </div>
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Tools That Inspire Growth
            </p>
          </div>
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Features Tailored for You
            </p>
          </div>
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Tailored Services
            </p>
          </div>
          <div className="flex items-center">
            <Image
              src={list_icon}
              alt="list_icon"
              className="w-fit h-fit mr-2"
            />
            <p className="text-[#141414] font-manrope text-[13px] md:text-[16px] font-[600] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] ">
              Empowering Your Stories
            </p>
          </div>
        </div>
        <Link href={linkHref} className="flex items-center justify-center mx-auto lg:mx-0 w-full !h-9 2xl:!h-11 sm:w-fit font-inter text-[13px] md:text-[14px] 2xl:text-[15px] 3xl:text-[16px] 4xl:text-[17px] !bg-[#044093] !text-[#fff] px-[1.5vw] py-[0.5vw] rounded-[5px]">
          {isLogged ? 'Start Writing' : 'My Account'}
          <IconArrowRight  className="inline-block pl-[0.5vw] w-6 h-6 2xl:h-6 2xl:w-8" />
        </Link>
      </div>
    </div>
  );
}

export default Advantages;