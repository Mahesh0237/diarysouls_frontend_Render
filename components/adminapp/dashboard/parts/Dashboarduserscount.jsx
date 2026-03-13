'use client'
import { Loadingoverlay } from '@nayeshdaggula/tailify'
import { IconNotebook, IconUsers } from '@tabler/icons-react'
import React from 'react'

function Dashboarduserscount({ usersCount, isLoadingCount }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative">
            {/* Active Users */}
            <div className='bg-green-50 border-1 border-green-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-green-100 rounded-full'>
                        <IconUsers size={24} stroke={1.5} className="text-green-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.activeUsers) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.activeUsers > 1 ? "Active Users" : "Active User"}`}</p>
                    </div>
                </div>
            </div>

            {/* Active Employees */}
            <div className='bg-blue-50 border-1 border-blue-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-blue-100 rounded-full'>
                        <IconUsers size={24} stroke={1.5} className="text-blue-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.ActiveEmployees) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.ActiveEmployees > 1 ? "Active Employees" : "Active Employee"}`}</p>
                    </div>
                </div>
            </div>

            {/* Inactive Users */}
            <div className='bg-red-50 border-1 border-red-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-red-100 rounded-full'>
                        <IconUsers size={24} stroke={1.5} className="text-red-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.inActiveUsers) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.inActiveUsers > 1 ? "Inactive Users" : "Inactive User"}`}</p>
                    </div>
                </div>
            </div>

            {/* Active Diaries */}
            <div className='bg-purple-50 border-1 border-purple-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-purple-100 rounded-full'>
                        <IconNotebook size={24} stroke={1.5} className="text-purple-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.activedDariesCount) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.activedDariesCount > 1 ? "Active Diaries" : "Active Diary"}`}</p>
                    </div>
                </div>
            </div>

            {/* Suspended Diaries */}
            <div className='bg-yellow-50 border-1 border-yellow-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-yellow-100 rounded-full'>
                        <IconNotebook size={24} stroke={1.5} className="text-yellow-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.suspendedDiriesCount) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.suspendedDiriesCount > 1 ? "Suspended Diaries" : "Suspended Diary"}`}</p>
                    </div>
                </div>
            </div>


            {/* Inactive Employees */}
            <div className='bg-orange-50 border-1 border-orange-500 rounded-lg p-4 h-24 flex flex-col justify-center hover:shadow-md transition-shadow'>
                <div className='flex flex-row items-center gap-3'>
                    <div className='p-2 bg-orange-100 rounded-full'>
                        <IconUsers size={24} stroke={1.5} className="text-orange-600" />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-xl font-bold text-gray-800'>{new Intl.NumberFormat().format(usersCount?.InActiveEmployees) || 0}</h1>
                        <p className='text-sm text-gray-500'>{`${usersCount?.InActiveEmployees > 1 ? "Inactive Employees" : "Inactive Employee"}`}</p>
                    </div>
                </div>
            </div>

            {/* Loading Overlay */}
            {isLoadingCount && (
                <div className='absolute inset-0 bg-black bg-opacity-20 flex flex-row justify-center items-center z-50 rounded-lg'>
                    <Loadingoverlay visible={isLoadingCount} overlayBg='' />
                </div>
            )}
        </div>
    )
}

export default Dashboarduserscount