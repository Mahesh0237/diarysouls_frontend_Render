'use client'
import TableLoadingEffect from '@/components/shared/Tableloadingeffect'
import { Button } from '@nayeshdaggula/tailify'
import { IconEye } from '@tabler/icons-react'
import dayjs from 'dayjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Latestadmidiries({ latestDiriesLoading, latestDiries }) {
    return (
        <>
            <h3 className='text-lg font-semibold text-gray-800 pt-4'>Latest Diaries</h3>
            <div className='bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden'>

                <div className="relative overflow-x-auto">
                    <table className="w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Diary Name
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Author
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Created Date
                                </th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider sticky_column_last">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {latestDiriesLoading === false ? (
                                latestDiries.length > 0 ? (
                                    latestDiries.map((diary, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-2 whitespace-nowrap">
                                                <div className="text-[12px] font-medium text-gray-900">
                                                    {diary?.name || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-2 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-7 w-7 rounded-full overflow-hidden">
                                                        {diary?.author_image ? (
                                                            <Image
                                                                src={diary?.author_image}
                                                                alt={`${diary.author_name || 'Author'} profile`}
                                                                width={32}
                                                                height={32}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="h-full w-full bg-[#044093] flex items-center justify-center text-[#fff] text-xs">
                                                                {diary?.author_name?.charAt(0)?.toUpperCase() || 'A'}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-[12px] font-medium  text-gray-900">
                                                            {diary?.author_name || 'N/A'}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-2 whitespace-nowrap">
                                                <div className="text-[12px] font-medium text-gray-500">
                                                    {dayjs(diary?.created_at).format("DD MMM YYYY")}
                                                </div>
                                            </td>
                                            <td className="px-6 py-2 whitespace-nowrap text-right sticky_column_last">
                                                <Link href={`/admin/diarydetails/${diary?.uuid}`} className='flex items-center justify-center'>
                                                    <Button variant='default' size='xs' color='#41b6e6' className='flex items-center justify-center gap-1.5'>
                                                        <IconEye size={14} className=' 4xl:size-5' />
                                                    </Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center">
                                            <div className="text-[12px] font-medium text-gray-500">No diaries found</div>
                                        </td>
                                    </tr>
                                )
                            ) : (
                                <TableLoadingEffect colspan={4} tr={4} />
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Latestadmidiries