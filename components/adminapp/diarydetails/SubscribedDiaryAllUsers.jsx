import React, { useState } from 'react'
import Image from 'next/image';

function SubscribedDiaryAllUsers({ subscribedDiaryUsers, subscribedDiaryUsersLoading }) {
    const [activeTab, setActiveTab] = useState('Active');

    const activeUsers = subscribedDiaryUsers?.filter(user => user.status === "Active") || [];
    const inactiveUsers = subscribedDiaryUsers?.filter(user => user.status !== "Active") || [];

    return (
        <div className='relative flex flex-col gap-2'>
            <div className="flex flex-row items-center w-full gap-2">
                <button
                    onClick={() => setActiveTab('Active')}
                    className={` w-full px-4 py-2 text-[12px] font-medium rounded-t-md ${activeTab === 'Active' ? 'bg-[#044093] text-white' : 'bg-gray-200 text-[#044093]'}`}
                >
                    Active Subscribers
                </button>
                <button
                    onClick={() => setActiveTab('Inactive')}
                    className={`w-full px-4 py-2 text-[12px] font-medium rounded-t-md ${activeTab === 'Inactive' ? 'bg-[#044093] text-white' : 'bg-gray-200 text-[#044093]'}`}
                >
                    Inactive Subscribers
                </button>
            </div>

            <div
                className={`w-full flex flex-col gap-2 ${(activeTab === 'Active' ? activeUsers : inactiveUsers)?.length > 1
                    ? 'overflow-y-scroll h-22'
                    : ''
                    }`}
            >
                {
                    subscribedDiaryUsersLoading ? (
                        <div className="flex items-center justify-center w-full p-4">
                            <p className="text-[14px] text-gray-500">Loading subscribers...</p>
                        </div>
                    ) : (
                        (activeTab === 'Active' ? activeUsers : inactiveUsers)?.length > 0 ? (
                            (activeTab === 'Active' ? activeUsers : inactiveUsers).map((ele, index) => (
                                <div key={index} className="flex items-center justify-center bg-[#f0f4ff] p-2 rounded-md shadow-sm w-full min-w-[200px] h-10">
                                    {
                                        ele?.profile_image ? (
                                            <div className='relative w-6 h-6'>
                                                <Image
                                                    src={ele.profile_image}
                                                    alt={ele?.name}
                                                    fill
                                                    className="absolute rounded-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center bg-[#044093] text-white text-[10px] font-semibold rounded-full w-6 h-6">
                                                {ele?.name?.slice(0, 2).toUpperCase() || 'NA'}
                                            </div>
                                        )
                                    }
                                    <p className="text-[12px] font-medium text-[#044093] ml-2">{ele?.name || 'N/A'}</p>
                                    <div className={`!text-white text-[10px] !px-2 !py-[2px] !rounded-md ml-auto my-auto cursor-pointer ${ele?.status === "Active" ? 'bg-green-400'
                                        : ele?.status === "Expired" ? "bg-red-400"
                                            : "bg-amber-400"
                                        }`}>
                                        {ele?.status}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex items-center justify-center w-full p-4">
                                <p className="text-[14px] text-gray-500">No subscribers found</p>
                            </div>
                        )
                    )
                }
            </div>

        </div>
    )
}

export default SubscribedDiaryAllUsers