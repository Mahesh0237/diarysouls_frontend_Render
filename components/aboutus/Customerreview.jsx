"use client";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import {
  IconArrowLeft,
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import Customerreviewcard from "./Customerreviewcard";
import customerProfile from "@/public/assets/customer_profile.svg";
import femaleAvatar1 from "@/public/assets/female_avatar.jpg";
import femaleAvatar2 from "@/public/assets/femaleprofile.png";
import maleAvatar1 from "@/public/assets/male_avatar.jpg";
import maleAvatar2 from "@/public/assets/maleprofile.png";

function Customerreview() {
  const swiperRef = useRef(null);
  const [activeButton, setActiveButton] = useState("next");

  const updateButton = (direction) => {
    setActiveButton(direction);
  };

  // Array of review objects
  const reviews = [
    {
      id: 1,
      rating: " ⭐️⭐️⭐️⭐️⭐️ ",
      reviewtext:
        "Diary Souls gave me a safe space to pour my heart out every day. Reading back my old entries feels like flipping through the pages of my own life — raw, real, and beautiful.",
      customer_profile: femaleAvatar1,
      customer_name: "Ankitha",
      customer_desg: "Daily Diary Writer",
    },
    {
      id: 2,
      rating: " ⭐️⭐️⭐️⭐️⭐️ ",
      reviewtext:
        "I never thought I'd enjoy journaling until I found Diary Souls. Sharing my real-life stories with a community that truly listens has been incredibly healing and empowering.",
      customer_profile: maleAvatar1,
      customer_name: "Yuvansh Nandhan ",
      customer_desg: "Life Story Enthusiast",
    },
    {
      id: 3,
      rating: " ⭐️⭐️⭐️⭐️ ",
      reviewtext:
        "This platform is a mirror to my soul. Every diary entry I publish connects me with people who have lived through similar moments. It's more than an app — it's a community.",
      customer_profile: femaleAvatar2,
      customer_name: "Priya",
      customer_desg: "Storyteller & Blogger",
    },
    {
      id: 4,
      rating: " ⭐️⭐️⭐️⭐️⭐️ ",
      reviewtext:
        "Writing my daily diary on Diary Souls has helped me process my emotions and grow as a person. The simplicity of the platform keeps me coming back every single day.",
      customer_profile: maleAvatar2,
      customer_name: "Prem Kumar",
      customer_desg: "Student & Aspiring Writer",
    },
    {
      id: 5,
      rating: " ⭐️⭐️⭐️⭐️⭐️ ",
      reviewtext:
        "Diary Souls is the only place where I feel truly heard. Sharing my real experiences — the highs, the lows, the everyday moments — has never felt this meaningful before.",
      customer_profile: femaleAvatar1,
      customer_name: "Meera Joshi",
      customer_desg: "Freelancer & Diary Lover",
    },
  ];

  return (
    <div className="px-[3.3vw] py-[8vh] w-full mx-auto h-fit bg-[#FAFAFA] space-y-[2vh] flex flex-col">
      <div className="flex flex-row justify-between items-start px-3">
        <p className="text-[#2B2B2B] md:font-semibold font-[600] font-manrope text-[18px] md:text-[36px] 2xl:text-[40px] 3xl:text-[44px] 4xl:text-[48px] capitalize">
          Valuable Words From <span className="block">Customers</span>
        </p>
        <div className="space-x-2">
          <button
            onClick={() => {
              swiperRef.current?.slidePrev();
              updateButton("prev");
            }}
            className={`bg-[#044093] rounded-full p-1 cursor-pointer focus:outline-none ${activeButton === "prev" ? "bg-[#044093]" : "bg-[#044093]/40"
              }`}
            aria-label="Previous slide"
          >
            <IconArrowLeft color="#ffffff" className="h-6 w-6 2xl:h-10 2xl:w-10" />
          </button>

          <button
            onClick={() => {
              swiperRef.current?.slideNext();
              updateButton("next");
            }}
            className={`bg-[#044093] rounded-full p-1 focus:outline-none cursor-pointer ${activeButton === "next" ? "bg-[#044093]" : "bg-[#044093]/40"
              }`}
            aria-label="Next slide"
          >
            <IconArrowRight color="#ffffff" className="h-6 w-6 2xl:h-10 2xl:w-10" />
          </button>
        </div>
      </div>
      {/* <div className="relative w-full">
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={4}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    }}
                    className="w-full h-full"
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                >
                    {reviews.length !== 0 ? (
                        reviews.map((review, index) => (
                            <SwiperSlide key={index}>
                                <Customerreviewcard
                                    rating={review.rating}
                                    reviewtext={review.reviewtext}
                                    customer_profile={review.customer_profile}
                                    customer_name={review.customer_name}
                                    customer_desg={review.customer_desg}
                                />
                            </SwiperSlide>
                        ))
                    ) : (
                        <p className="text-[16px] enter">No reviews available</p>
                    )}
                </Swiper>
            </div> */}
      <div className="relative w-full">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1} // Default for mobile
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          breakpoints={{
            // When window width is >= 640px (sm breakpoint)
            640: {
              slidesPerView: 2,
            },
            // When window width is >= 768px (md breakpoint)
            768: {
              slidesPerView: 3,
            },
            // When window width is >= 1024px (lg breakpoint)
            1024: {
              slidesPerView: 4,
            },
          }}
          className="w-full h-full"
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {reviews.length !== 0 ? (
            reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <Customerreviewcard
                  rating={review.rating}
                  reviewtext={review.reviewtext}
                  customer_profile={review.customer_profile}
                  customer_name={review.customer_name}
                  customer_desg={review.customer_desg}
                />
              </SwiperSlide>
            ))
          ) : (
            <p className="text-[16px] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[26px] enter">No reviews available</p>
          )}
        </Swiper>
      </div>
    </div>
  );
}

export default Customerreview;
