import Image from "next/image";
import React from "react";
import contact_withus from "@/public/assets/contact_withus.png";
import Contactform from "./Contactform";

function Contact() {
  return (
    <div className="flex flex-col md:flex-row px-[3.3vw] pb-[8vh] w-full mx-auto h-fit bg-[#fff] space-x-[1vw]">
      <div className="w-full md:basis-[50%] lg:basis-[61%] rounded-lg">
        <Image
          src={contact_withus}
          alt="contact_withus"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="w-full md:basis-[50%] lg:basis-[39%] bg-[#F4F4F4] p-[3%] rounded-lg space-y-[1.8vh]">
        <p className="text-[20px] md:text-[32px] 2xl:text-[36px] 3xl:text-[40px] 4xl:text-[48px] text-[#2B2B2B] font-manrope font-[800] leading-tight">
          Let's get in touch
        </p>
        <p className="text-[#2B2B2B]/60 font-manrope text-[14px] md:text-[16px] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] font-[500]">
          Unveiling the passion, purpose, and heart behind everything we do.
        </p>
        <Contactform />
      </div>
    </div>
  );
}

export default Contact;
