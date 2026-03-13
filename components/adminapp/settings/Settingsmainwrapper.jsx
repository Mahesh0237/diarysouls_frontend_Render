'use client'
import React, { useEffect, useState } from 'react';
import { IconApiApp, IconCoins, IconSettingsCog } from '@tabler/icons-react';
import Companygeneralinfo from './companyinfo/Companygeneralinfo';
import Logosettins from './companyinfo/Logosettins';
import { useRouter } from 'next/navigation';
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails';
import Soacialmedialogoswrapper from './companyinfo/Soacialmedialogoswrapper';
import Othersettingswrapper from './othersettings/Othersettingswrapper';

function Settingsmainwrapper() {
    const permissions = useEmployeDetails((state) => state.permissions)
    const router = useRouter();
    const [activeTaskTab, setActiveTaskTab] = useState('company_info');
    const tabChange = (tab) => {
        setActiveTaskTab(tab);
    }

    useEffect(() => {
        if (!permissions || !Array.isArray(permissions?.main_page)) return;

        if (!permissions?.main_page?.includes("settings_page")) {
            router.push('/admin/dashboard');
        }
    }, [permissions])

    return (
        <>
            <div className='flex md:flex-row flex-col justify-between border-b'>
                <h1 className="text-xl md:text-2xl font-semibold">Settings</h1>
                <div className="flex justify-between md:justify-start items-center gap-6 mt-2">
                    {permissions?.settings_page?.includes("companyinfo_tab") && (
                        <div onClick={() => tabChange('company_info')} className="justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-[3px] cursor-pointer">
                            <div className='flex gap-1'>
                                <svg
                                    width={22}
                                    height={22}
                                    viewBox="0 0 18 18"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M15.0082 13.1236H13.7215C12.948 13.1236 12.3187 13.7564 12.3187 14.5299V15.0186H16.4145V14.5299C16.4145 13.7564 15.7816 13.1236 15.0082 13.1236ZM15.3633 12.6666C16.2457 12.8354 16.9066 13.6123 16.9066 14.5299V15.0186H17.2617C17.3988 15.0186 17.5078 15.1275 17.5078 15.2646V17.0225C17.5078 17.1596 17.3988 17.2686 17.2617 17.2686H0.738281C0.601172 17.2686 0.492188 17.1596 0.492188 17.0225V15.2646C0.492188 15.1275 0.601172 15.0186 0.738281 15.0186H1.09336V14.5299C1.09336 13.6123 1.7543 12.8354 2.63672 12.6666C1.98633 12.0936 1.95469 11.0881 2.56641 10.4729C2.88633 10.1529 3.33984 9.9877 3.81094 10.0439V4.17637C3.81094 2.27793 5.36133 0.727539 7.25977 0.727539H10.4625C10.5996 0.727539 10.7086 0.836523 10.7086 0.973633V4.03574H13.9359C14.073 4.03574 14.182 4.14473 14.182 4.28184V10.0439C15.082 9.93496 15.8695 10.6381 15.8695 11.5381C15.873 11.9846 15.6762 12.3889 15.3633 12.6666ZM11.9953 13.7529C12.2484 13.1939 12.7617 12.7826 13.3699 12.6666C12.5648 11.9564 12.7441 10.6662 13.6934 10.1916V4.52793H10.7121V9.81894C10.7121 9.87519 10.6945 9.92793 10.6629 9.97012C10.9793 10.7295 10.7402 11.6014 10.0969 12.0936C11.0039 12.2166 11.7527 12.8775 11.9953 13.7529ZM4.275 13.1236H2.98828C2.21836 13.1236 1.58555 13.7564 1.58555 14.5299V15.0186H5.68125V14.5299C5.68125 13.7564 5.04844 13.1236 4.275 13.1236ZM4.63008 12.6666C5.23828 12.7826 5.75156 13.1939 6.00469 13.7529C6.24727 12.8775 6.99609 12.2166 7.90313 12.0936C7.0418 11.4326 6.95391 10.1635 7.72383 9.39004C8.40586 8.70801 9.50625 8.6834 10.2164 9.34082V1.21973H7.25977C5.63555 1.21973 4.30313 2.55215 4.30313 4.17637V10.1881C5.25586 10.6662 5.43164 11.9564 4.63008 12.6666ZM3.63164 10.5256C2.73164 10.5256 2.27813 11.6189 2.91445 12.2553C3.55078 12.8916 4.64414 12.4381 4.64414 11.5381C4.64766 10.9791 4.19414 10.5256 3.63164 10.5256ZM9 9.35488C8.27578 9.35488 7.69219 9.94199 7.69219 10.6627C7.69219 11.3869 8.27578 11.9705 9 11.9705C9.72422 11.9705 10.3078 11.3834 10.3078 10.6627C10.3078 9.94199 9.72422 9.35488 9 9.35488ZM9.79453 12.5646H8.20898C7.22461 12.5646 6.41602 13.3732 6.41602 14.3576V15.0186H11.584V14.3576C11.584 13.3732 10.7789 12.5646 9.79453 12.5646ZM14.3648 10.5256C13.4648 10.5256 13.0113 11.6189 13.6477 12.2553C14.284 12.8916 15.3773 12.4381 15.3773 11.5381C15.3809 10.9791 14.9273 10.5256 14.3648 10.5256ZM11.802 5.88145C11.6648 5.88145 11.5559 5.77246 11.5559 5.63535C11.5559 5.49824 11.6648 5.38926 11.802 5.38926H12.6035C12.7406 5.38926 12.8496 5.49824 12.8496 5.63535C12.8496 5.77246 12.7406 5.88145 12.6035 5.88145H11.802ZM12.1148 8.85215C11.9777 8.85215 11.8688 8.74316 11.8688 8.60605C11.8688 8.46895 11.9777 8.35996 12.1148 8.35996H12.6C12.7371 8.35996 12.8461 8.46895 12.8461 8.60605C12.8461 8.74316 12.7371 8.85215 12.6 8.85215H12.1148ZM11.802 7.36504C11.6648 7.36504 11.5559 7.25605 11.5559 7.11895C11.5559 6.98184 11.6648 6.87285 11.802 6.87285H12.6035C12.7406 6.87285 12.8496 6.98184 12.8496 7.11895C12.8496 7.25605 12.7406 7.36504 12.6035 7.36504H11.802ZM5.41055 10.3393C5.27344 10.3393 5.16445 10.2303 5.16445 10.0932C5.16445 9.95605 5.27344 9.84707 5.41055 9.84707H5.96953C6.10664 9.84707 6.21563 9.95605 6.21563 10.0932C6.21563 10.2303 6.10664 10.3393 5.96953 10.3393H5.41055ZM5.41055 8.85918C5.27344 8.85918 5.16445 8.7502 5.16445 8.61309C5.16445 8.47598 5.27344 8.36699 5.41055 8.36699H5.96953C6.10664 8.36699 6.21563 8.47598 6.21563 8.61309C6.21563 8.7502 6.10664 8.85918 5.96953 8.85918H5.41055ZM5.41055 7.3791C5.27344 7.3791 5.16445 7.27012 5.16445 7.13301C5.16445 6.9959 5.27344 6.88691 5.41055 6.88691H5.96953C6.10664 6.88691 6.21563 6.9959 6.21563 7.13301C6.21563 7.27012 6.10664 7.3791 5.96953 7.3791H5.41055ZM8.55703 7.3791C8.41992 7.3791 8.31094 7.27012 8.31094 7.13301C8.31094 6.9959 8.41992 6.88691 8.55703 6.88691H9.11602C9.25312 6.88691 9.36211 6.9959 9.36211 7.13301C9.36211 7.27012 9.25312 7.3791 9.11602 7.3791H8.55703ZM6.98203 7.3791C6.84492 7.3791 6.73594 7.27012 6.73594 7.13301C6.73594 6.9959 6.84492 6.88691 6.98203 6.88691H7.54102C7.67813 6.88691 7.78711 6.9959 7.78711 7.13301C7.78711 7.27012 7.67813 7.3791 7.54102 7.3791H6.98203ZM5.41055 5.89902C5.27344 5.89902 5.16445 5.79004 5.16445 5.65293C5.16445 5.51582 5.27344 5.40684 5.41055 5.40684H5.96953C6.10664 5.40684 6.21563 5.51582 6.21563 5.65293C6.21563 5.79004 6.10664 5.89902 5.96953 5.89902H5.41055ZM8.55703 5.89902C8.41992 5.89902 8.31094 5.79004 8.31094 5.65293C8.31094 5.51582 8.41992 5.40684 8.55703 5.40684H9.11602C9.25312 5.40684 9.36211 5.51582 9.36211 5.65293C9.36211 5.79004 9.25312 5.89902 9.11602 5.89902H8.55703ZM6.98203 5.89902C6.84492 5.89902 6.73594 5.79004 6.73594 5.65293C6.73594 5.51582 6.84492 5.40684 6.98203 5.40684H7.54102C7.67813 5.40684 7.78711 5.51582 7.78711 5.65293C7.78711 5.79004 7.67813 5.89902 7.54102 5.89902H6.98203ZM5.41055 4.41895C5.27344 4.41895 5.16445 4.30996 5.16445 4.17285C5.16445 4.03574 5.27344 3.92676 5.41055 3.92676H5.96953C6.10664 3.92676 6.21563 4.03574 6.21563 4.17285C6.21563 4.30996 6.10664 4.41895 5.96953 4.41895H5.41055ZM8.55703 4.41895C8.41992 4.41895 8.31094 4.30996 8.31094 4.17285C8.31094 4.03574 8.41992 3.92676 8.55703 3.92676H9.11602C9.25312 3.92676 9.36211 4.03574 9.36211 4.17285C9.36211 4.30996 9.25312 4.41895 9.11602 4.41895H8.55703ZM6.98203 4.41895C6.84492 4.41895 6.73594 4.30996 6.73594 4.17285C6.73594 4.03574 6.84492 3.92676 6.98203 3.92676H7.54102C7.67813 3.92676 7.78711 4.03574 7.78711 4.17285C7.78711 4.30996 7.67813 4.41895 7.54102 4.41895H6.98203ZM8.55703 2.93887C8.41992 2.93887 8.31094 2.82988 8.31094 2.69277C8.31094 2.55566 8.41992 2.44668 8.55703 2.44668H9.11602C9.25312 2.44668 9.36211 2.55566 9.36211 2.69277C9.36211 2.82988 9.25312 2.93887 9.11602 2.93887H8.55703ZM6.98203 2.93887C6.84492 2.93887 6.73594 2.82988 6.73594 2.69277C6.73594 2.55566 6.84492 2.44668 6.98203 2.44668H7.54102C7.67813 2.44668 7.78711 2.55566 7.78711 2.69277C7.78711 2.82988 7.67813 2.93887 7.54102 2.93887H6.98203ZM0.984375 16.7799H17.0156V15.5107H0.984375V16.7799Z"
                                        fill="#2B2B2B"
                                    />
                                </svg>
                                <p className="flex-grow-0 flex-shrink-0 text-sm text-left text-[#2b2b2b]">Company Info</p>
                            </div>
                            {activeTaskTab === 'company_info' ? <div className="h-[2px] bg-black rounded-full w-full flex mt-3.5 -mb-[4px]" /> : <div className="h-[2px] bg-transparent rounded-full w-full flex mt-3.5" />}
                        </div>
                    )}
                    {permissions?.settings_page?.includes("themesettings_tab") && (
                        <div
                            onClick={() => tabChange('api_settings')}
                            className="justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[3px] cursor-pointer">
                            <div className='flex gap-1'>
                                <IconApiApp color='#737373' size={24} />
                                <p className="flex-grow-0 flex-shrink-0 text-sm text-left text-[#2b2b2b]">Theme Settings</p>
                            </div>
                            {activeTaskTab === 'api_settings' ? <div className="h-[2px] bg-black rounded-full w-full flex mt-3" /> : <div className="h-[2px] bg-transparent rounded-full w-full flex mt-3" />}
                        </div>
                    )}
                    {permissions?.settings_page?.includes("other_settings") && (
                        <div
                            onClick={() => tabChange('other_settings')}
                            className="justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[3px] cursor-pointer">
                            <div className='flex gap-1'>
                                <IconSettingsCog color='#737373' size={24} />
                                <p className="flex-grow-0 flex-shrink-0 text-sm text-left text-[#2b2b2b]">Other Settings</p>
                            </div>
                            {activeTaskTab === 'other_settings' ? <div className="h-[2px] bg-black rounded-full w-full flex mt-3" /> : <div className="h-[2px] bg-transparent rounded-full w-full flex mt-3" />}
                        </div>
                    )}
                </div>
            </div>
            <div>
                {permissions?.settings_page?.includes("companyinfo_tab") && activeTaskTab === 'company_info' &&
                    <>
                        <Companygeneralinfo
                            permissions={permissions}
                        />
                        <Soacialmedialogoswrapper />
                    </>
                }
                {permissions?.settings_page?.includes("themesettings_tab") && activeTaskTab === 'api_settings' &&
                    <Logosettins
                        permissions={permissions}
                    />
                }

                {permissions?.settings_page?.includes("other_settings") && activeTaskTab === 'other_settings' &&
                    <Othersettingswrapper
                        permissions={permissions}
                    />
                }
            </div>
        </>
    )
}

export default Settingsmainwrapper