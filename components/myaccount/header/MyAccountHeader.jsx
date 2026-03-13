"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { IconMenu2, IconX, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import React from "react";
import MyAccountMainHeader from "./MyAccountMainHeader";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

function MyAccountHeader({ user_uid }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [showCarousel, setShowCarousel] = useState(false);
  const dropdownRef = useRef(null);
  const drawerRef = useRef(null);
  const swiperRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const checkOverflow = () => {
      if (containerRef.current) {
        const container = containerRef.current;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        setShowCarousel(scrollWidth > clientWidth);
      }
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);

    return () => window.removeEventListener('resize', checkOverflow);
  }, []);

  const isActive = (path) => pathname.includes(path);
  const isDiaryActive = pathname.includes("/diary");

  const linkClass = (path) =>
    `block font-normal text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[22px] py-2 ${isActive(path) ? "text-white" : "text-white/60"
    } `;

  const handleSlideChange = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <>
      <MyAccountMainHeader
        user_uid={user_uid}
      />
      <nav className="w-full bg-[#044093] text-white flex items-center justify-between px-[6vw] lg:px-10 py-3 shadow-md z-[9999]">
        {/* Hamburger (mobile only) */}
        {/* <div className="md:hidden">
          <IconMenu2
            className="w-6 h-6 cursor-pointer"
            onClick={() => setDrawerOpen(true)}
          />
        </div> */}

        {/* Left Side (desktop) */}
        <div className="relative w-full px-8 lg:px-0">
          {showCarousel ? (
            <>
              <Swiper
                ref={swiperRef}
                modules={[Navigation]}
                loop={false}
                spaceBetween={40}
                slidesPerView="auto"
                navigation={{
                  nextEl: '.custom-header-next-btn',
                  prevEl: '.custom-header-prev-btn',
                }}
                onSlideChange={handleSlideChange}
                onSwiper={(swiper) => {
                  setIsBeginning(swiper.isBeginning);
                  setIsEnd(swiper.isEnd);
                }}
                className="flex"
              >
                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/dashboard"
                    className={linkClass("/myaccount/dashboard")}
                  >
                    Dashboard
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/diary"
                    className={linkClass("/myaccount/diary")}
                  >
                    My Diary
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/profile"
                    className={linkClass("/myaccount/profile")}
                  >
                    Profile
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/chats"
                    className={linkClass("/myaccount/chats")}
                  >
                    Chats
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/invitations"
                    className={linkClass("/myaccount/invitations")}
                  >
                    Invitations
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/contribution-requests"
                    className={linkClass("/myaccount/contribution-requests")}
                  >
                    Contribution Requests
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/bank-accounts"
                    className={linkClass("/myaccount/bank-accounts")}
                  >
                    Bank Accounts
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/wallet"
                    className={linkClass("/myaccount/wallet")}
                  >
                    Wallet
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/subscriptions"
                    className={linkClass("/myaccount/subscriptions")}
                  >
                    Subscribed users
                  </Link>
                </SwiperSlide>

                <SwiperSlide style={{ width: 'auto' }}>
                  <Link
                    href="/myaccount/subscriptionpaymenthistory"
                    className={linkClass("/myaccount/subscriptionpaymenthistory")}
                  >
                    Payment History
                  </Link>
                </SwiperSlide>
              </Swiper>

              <div className="absolute top-1/2 -translate-y-1/2 -left-2 z-10">
                <button
                  className={`cursor-pointer flex items-center justify-center custom-header-prev-btn w-6 h-6  rounded-full transition-colors ${isBeginning
                      ? 'bg-white/20 cursor-not-allowed opacity-50'
                      : 'bg-[#d9e9ff] hover:bg-[#d9e9ff] text-[#044093]'
                    }`}
                  disabled={isBeginning}
                >
                  <IconChevronLeft size={14} />
                </button>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 -right-2 z-10">
                <button
                  className={`cursor-pointer flex items-center justify-center custom-header-next-btn w-6 h-6 rounded-full transition-colors ${isEnd
                      ? 'bg-white/20 cursor-not-allowed opacity-50'
                      : 'bg-[#d9e9ff] hover:bg-[#d9e9ff] text-[#044093]'
                    }`}
                  disabled={isEnd}
                >
                  <IconChevronRight size={14} />
                </button>
              </div>
            </>
          ) : (
            <div ref={containerRef} className="flex items-center gap-10 2xl:gap-15">
              <Link
                href="/myaccount/dashboard"
                className={linkClass("/myaccount/dashboard")}
              >
                Dashboard
              </Link>

              <Link
                href="/myaccount/diary"
                className={linkClass("/myaccount/diary")}
              >
                My Diary
              </Link>

              <Link
                href="/myaccount/profile"
                className={linkClass("/myaccount/profile")}
              >
                Profile
              </Link>
              <Link
                href="/myaccount/chats"
                className={linkClass("/myaccount/chats")}
              >
                Chats
              </Link>
              <Link
                href="/myaccount/invitations"
                className={linkClass("/myaccount/invitations")}
              >
                Invitations
              </Link>
              <Link
                href="/myaccount/contribution-requests"
                className={linkClass("/myaccount/contribution-requests")}
              >
                Contribution Requests
              </Link>
              <Link
                href="/myaccount/bank-accounts"
                className={linkClass("/myaccount/bank-accounts")}
              >
                Bank Accounts
              </Link>
              <Link
                href="/myaccount/wallet"
                className={linkClass("/myaccount/wallet")}
              >
                Wallet
              </Link>
              <Link
                href="/myaccount/subscriptions"
                className={linkClass("/myaccount/subscriptions")}
              >
                Subscribed users
              </Link>
              <Link
                href="/myaccount/subscriptionpaymenthistory"
                className={linkClass("/myaccount/subscriptionpaymenthistory")}
              >
                Payment History
              </Link>
            </div>
          )}
        </div>

      </nav>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Drawer */}
          <div
            ref={drawerRef}
            className="absolute left-0 top-0 bg-[#044093] text-white w-full xs:w-[50vw] h-full pt-10 p-6 shadow-lg flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Menu</h2>
              <IconX
                className="w-5 h-5 cursor-pointer"
                onClick={() => setDrawerOpen(false)}
              />
            </div>

            <Link
              href="/myaccount/dashboard"
              className={linkClass("/myaccount/dashboard")}
              onClick={() => setDrawerOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/myaccount/diary"
              className={linkClass("/myaccount/diary")}
              onClick={() => setDrawerOpen(false)}
            >
              My Diary
            </Link>
            <Link
              href="/myaccount/profile"
              className={linkClass("/myaccount/profile")}
              onClick={() => setDrawerOpen(false)}
            >
              Profile
            </Link>
            <Link
              href="/myaccount/chats"
              className={linkClass("/myaccount/chats")}
              onClick={() => setDrawerOpen(false)}
            >
              Chats
            </Link>

            <Link
              href="/myaccount/invitations"
              className={linkClass("/myaccount/invitations")}
              onClick={() => setDrawerOpen(false)}
            >
              Invitations
            </Link>
            <Link
              href="/myaccount/contribution-requests"
              className={linkClass("/myaccount/contribution-requests")}
              onClick={() => setDrawerOpen(false)}
            >
              Contribution Requests
            </Link>
            <Link
              href="/myaccount/bank-accounts"
              className={linkClass("/myaccount/bank-accounts")}
              onClick={() => setDrawerOpen(false)}
            >
              Bank Accounts
            </Link>
            <Link
              href="/myaccount/wallet"
              className={linkClass("/myaccount/wallet")}
              onClick={() => setDrawerOpen(false)}
            >
              Wallet
            </Link>
            <Link
              href="/myaccount/subscriptions"
              className={linkClass("/myaccount/subscriptions")}
              onClick={() => setDrawerOpen(false)}
            >
              Subscribed users
            </Link>
            <Link
              href="/myaccount/subscriptionpaymenthistory"
              className={linkClass("/myaccount/subscriptionpaymenthistory")}
              onClick={() => setDrawerOpen(false)}
            >
              Payment History
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default MyAccountHeader;