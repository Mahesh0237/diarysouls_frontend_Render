import { Button, Loadingoverlay } from '@nayeshdaggula/tailify'
import { IconEye } from '@tabler/icons-react'
import dayjs from 'dayjs'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

function Latestenquires({ enquiresLoading, latestEnquires }) {
    const router = useRouter()
    return (
        <>
            <h2 className='text-[16px] font-semibold mt-2'>Latest Enquires</h2>
            <div className='bg-white rounded-lg shadow-sm p-2 relative'>
                <div className='flex flex-col gap-2'>
                    {
                        latestEnquires?.length !== 0 ?
                            latestEnquires?.map((enquire, index) => (
                                <div key={index} className='flex flex-row justify-between items-center bg-[#f5f5f5] px-2 py-2 rounded-lg'>
                                    <div className='flex flex-col'>
                                        <div className='flex flex-row items-center justify-between gap-10'>
                                            <h3 className='text-[12px] font-semibold'>Ref-ID: {enquire?.uid}</h3>
                                            <h3 className='text-[12px] font-semibold'>From: {enquire?.name}</h3>
                                        </div>
                                        <p className='text-[12px] text-[#9e9e9e]'> Created Date: {dayjs(enquire?.created_at).format("DD MMM YYYY")}</p>
                                    </div>
                                    <Link href={`/admin/enquiries?enquiry_uid=${enquire?.uid}`}>
                                        <IconEye className=' text-[12px] cursor-pointer' />
                                    </Link>
                                </div>
                            ))
                            :
                            <div className='flex flex-row justify-center items-center bg-[#f5f5f5] px-2 py-2 rounded-lg'>
                                <h3 className='text-[12px] font-semibold'>No Enquires Found</h3>
                            </div>
                    }
                    {
                        latestEnquires?.length >= 5 &&
                        <Button onClick={() => {
                            router.push('/admin/enquiries')
                        }} className="w-full rounded !bg-[#044093]">
                            View All
                        </Button>
                    }
                </div>
                {
                    enquiresLoading &&
                    <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                        <Loadingoverlay visible={enquiresLoading} overlayBg='' />
                    </div>
                }
            </div>
        </>
    )
}

export default Latestenquires