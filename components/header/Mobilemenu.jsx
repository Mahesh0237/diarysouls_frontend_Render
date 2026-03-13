'use client'
import { IconHome, IconInfoCircle, IconMail, IconMinusVertical, IconUsers, IconVocabulary, } from '@tabler/icons-react';
import Link from 'next/link'
import { usePathname, } from 'next/navigation';
import React from 'react'

function Mobilemenu() {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;
  return (
    <div className="flex lg:mt-0 flex-col lg:flex-row lg:items-center justify-between mx-4 md:mx-8 gap-4 mb-12 mt-8">
      <Link
        href="/"
        className={` relative flex items-center gap-2 text-lg font-semibold font-roboto transition-colors duration-200 lg:px-4 lg:py-2 rounded-sm ${isActive('/')
          ? 'text-[#044093] bg-[#044093]/8 px-3 py-2 rounded-sm lg:bg-[#044093]/12'
          : 'text-[#2B2B2B] hover:text-[#044093] hover:bg-gray-50 px-3 py-2 rounded-sm lg:hover:bg-gray-100'
          }`}
      >
        <IconHome />
        {isActive('/') && <IconMinusVertical className='absolute top-[10px] -left-[11px]' />}
        <span>Home</span>
      </Link>

      <Link
        href="/aboutus"
        className={`relative flex items-center gap-2 text-lg font-semibold font-roboto transition-colors duration-200 lg:px-4 lg:py-2 rounded-sm ${isActive('/aboutus')
          ? 'text-[#044093] bg-[#044093]/8 px-3 py-2 rounded-sm lg:bg-[#044093]/12'
          : 'text-[#2B2B2B] hover:text-[#044093] hover:bg-gray-50 px-3 py-2 rounded-sm lg:hover:bg-gray-100'
          }`}
      >
        <IconInfoCircle />
        {isActive('/aboutus') && <IconMinusVertical className='absolute top-[10px] -left-[11px]' />}

        <span>About</span>
      </Link>

      <Link
        href="/diaries"
        className={`relative flex items-center gap-2 text-lg font-semibold font-roboto transition-colors duration-200 lg:px-4 lg:py-2 rounded-sm ${isActive('/diaries')
          ? 'text-[#044093] bg-[#044093]/8 px-3 py-2 rounded-sm lg:bg-[#044093]/12'
          : 'text-[#2B2B2B] hover:text-[#044093] hover:bg-gray-50 px-3 py-2 rounded-sm lg:hover:bg-gray-100'
          }`}
      >
        <IconVocabulary />
        {isActive('/diaries') && <IconMinusVertical className='absolute top-[10px] -left-[11px]' />}
        <span>Diaries</span>
      </Link>

      <Link
        href="/team"
        className={`relative flex items-center gap-2 text-lg font-semibold font-roboto transition-colors duration-200 lg:px-4 lg:py-2 rounded-sm ${isActive('/team')
          ? 'text-[#044093] bg-[#044093]/8 px-3 py-2 rounded-sm lg:bg-[#044093]/12'
          : 'text-[#2B2B2B] hover:text-[#044093] hover:bg-gray-50 px-3 py-2 rounded-sm lg:hover:bg-gray-100'
          }`}
      >
        <IconUsers />
        {isActive('/team') && <IconMinusVertical className='absolute top-[10px] -left-[11px]' />}
        <span>Team</span>
      </Link>

      <Link
        href="/contactus"
        className={`relative flex items-center gap-2 text-lg font-semibold font-roboto transition-colors duration-200 lg:px-4 lg:py-2 rounded-sm ${isActive('/contactus')
          ? 'text-[#044093] bg-[#044093]/8 px-3 py-2 rounded-sm lg:bg-[#044093]/12'
          : 'text-[#2B2B2B] hover:text-[#044093] hover:bg-gray-50 px-3 py-2 rounded-sm lg:hover:bg-gray-100'
          }`}
      >
        <IconMail />
        {isActive('/contactus') && <IconMinusVertical className='absolute top-[10px] -left-[11px]' />}
        <span>Contact us</span>
      </Link>
    </div>
  )
}

export default Mobilemenu