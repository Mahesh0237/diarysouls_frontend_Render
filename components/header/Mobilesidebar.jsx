'use client'
import { IconArrowNarrowRight, IconLogout2, IconX } from '@tabler/icons-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Mobilemenu from './Mobilemenu'
import { Button } from '@nayeshdaggula/tailify'

function Mobilesidebar({company_info, closeMobileMenu, checkIsLogged, handleResetUser, openLoginModal, openRegisterModal, logo}) {
    return (
        <div className='flex flex-col h-full'>
            <div className="flex flex-row items-center justify-between mb-4 mt-5 sm:mt-0 px-2 z-50">
                <Link href="/">
                    <Image
                        src={company_info?.light_logo || logo}
                        alt="LOGO"
                        height={160}
                        width={160}
                        style={{ height: "auto", width: "auto" }}
                        className="object-contain"
                    />
                </Link>
                <IconX
                    onClick={closeMobileMenu}
                    color="#040993"
                    className="cursor-pointer pr-2"
                    size={36}
                />
            </div>
            <Mobilemenu
                checkIsLogged={checkIsLogged}
                handleResetUser={handleResetUser}
            />
            {checkIsLogged ? (
                <div className="flex flex-col mx-4 items-center gap-y-4 mt-auto">
                                       <button
                        onClick={handleResetUser}
                        className="h-11 flex md:hidden items-center justify-center w-full font-inter text-[18px] md:text-[14px] !bg-[#044093] !rounded-md !text-[#fff] font-[600]"
                    >                       
                        <IconLogout2 className='mr-1 mt-[3px]' stroke={2} width={18} height={24} />
                         Logout{" "}
                    </button>
                </div>
            ) : (
                <div className="mx-4 space-y-4 flex flex-col mt-auto">
                    <Button
                        variant="default"
                        onClick={openLoginModal}
                        className="font-inter text-[18px] md:text-[14px] !bg-none !rounded-[2px] !text-[#2b2b2b] font-[600]"
                    >
                        Login
                    </Button>
                    <Button
                        onClick={openRegisterModal}
                        className="font-inter text-[18px] md:text-[14px] !bg-[#044093] !rounded-[2px] !text-[#fff] font-[600]"
                    >
                        Join Us Now{" "}
                        <IconArrowNarrowRight
                            className="hidden md:flex"
                            stroke={2}
                            width={18}
                            height={24}
                        />
                    </Button>
                </div>
            )}
        </div>
    )
}

export default Mobilesidebar