'use client'
import dayjs from 'dayjs'
import React, { useEffect, useState } from 'react'
import Updatestatusmodel from './Updatestatusmodel'
import Errorpanel from '@/components/shared/Errorpanel'
import Withdrawalapi from '@/components/api/Withdrawalapi'
import { IconX } from '@tabler/icons-react'
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails'
import { Button, Card, Loadingoverlay, Modal } from '@nayeshdaggula/tailify'

function Withdrawalviewwrapper({ closeWithdrawalView, withdrawalUId, refreshwithdrawalsData }) {
    const permissions = useEmployeDetails((state) => state.permissions);
    const access_token = useEmployeDetails((state) => state.access_token);

    const [isLoadingEffect, setIsLoadingEffect] = useState(true)
    const [singleWithdrawalData, setSingleWithdrawalData] = useState({})

    const [errorMessage, setErrorMessage] = useState('')
    async function fetchSingleWithdrawalsData(id) {
        Withdrawalapi.get('/getsinglewithdrawal', {
            params: {
                withdrawal_uid: id
            },
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((res) => {
                let data = res.data
                setIsLoadingEffect(false)
                if (data.status === 'error') {
                    let finalresponse = {
                        'message': data.message,
                    }
                    setErrorMessage(finalresponse)
                }
                setSingleWithdrawalData(data?.withdrawalHistory || {})
            })
            .catch((error) => {
                console.log(error)
                let finalresponse;
                if (error.response !== undefined) {
                    finalresponse = {
                        'message': error.message,
                        'server_res': error.response.data
                    };
                } else {
                    finalresponse = {
                        'message': error.message,
                        'server_res': null
                    };
                }
                setErrorMessage(finalresponse);
                setIsLoadingEffect(false);
                return false;
            })
    }

    useEffect(() => {
        fetchSingleWithdrawalsData(withdrawalUId)
    }, [withdrawalUId])

    const refreshSingleWithdrawalData = () => {
        fetchSingleWithdrawalsData(withdrawalUId)
    }

    const [updateStatusModal, setUpdateStatusModal] = useState(false)
    const openUpdateStatusModal = () => {
        setUpdateStatusModal(true)
    }
    const clodeUpdateStatusModal = () => {
        setUpdateStatusModal(false)
    }

    return (
        <div className='relative'>
            <div className='border-b border-[#c5c5c5] py-2'>
                <div className='flex flex-row justify-between items-center px-5'>
                    <p className="text-[18px] font-semibold">Withdrawals Request Details</p>
                    <div className='flex flex-row gap-2 items-center'>
                        {
                            singleWithdrawalData.status === 'Pending' ?
                                <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-1.5 px-5 py-1 rounded-2xl bg-[#fdecec] w-fit">
                                    <svg
                                        width={9}
                                        height={8}
                                        viewBox="0 0 9 8"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="flex-grow-0 flex-shrink-0 w-2 h-2 relative"
                                        preserveAspectRatio="xMidYMid meet"
                                    >
                                        <circle cx="4.42871" cy={4} r={3} fill="#EC0606" />
                                    </svg>
                                    <p className="flex-grow-0 flex-shrink-0 text-sm font-medium text-center text-[#ec0606]">
                                        Pending
                                    </p>
                                </div>
                                : singleWithdrawalData.status === 'Completed' ?
                                    <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-1.5 px-5 py-1 rounded-2xl bg-[#ecfdf3] w-fit">
                                        <svg
                                            width={9}
                                            height={8}
                                            viewBox="0 0 9 8"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="flex-grow-0 flex-shrink-0 w-2 h-2 relative"
                                            preserveAspectRatio="xMidYMid meet"
                                        >
                                            <circle cx="4.42871" cy={4} r={3} fill="#14BA6D" />
                                        </svg>
                                        <p className="flex-grow-0 flex-shrink-0 text-sm font-medium text-center text-[#037847]">Completed</p>
                                    </div>
                                    : singleWithdrawalData.status === 'Cancelled' &&
                                    <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-1.5 px-5 py-1 rounded-2xl bg-[#D6D6D6] w-fit">
                                        <svg
                                            width={9}
                                            height={8}
                                            viewBox="0 0 9 8"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="flex-grow-0 flex-shrink-0 w-2 h-2 relative"
                                            preserveAspectRatio="xMidYMid meet"
                                        >
                                            <circle cx="4.42871" cy={4} r={3} fill="#434343" />
                                        </svg>
                                        <p className="flex-grow-0 flex-shrink-0 text-sm font-medium text-center text-[#434343]">
                                            Cancelled
                                        </p>
                                    </div>
                        }
                        {
                            permissions?.withdrawal_page?.includes("update_withdrawal") &&
                            singleWithdrawalData?.status === 'Pending' && (
                                <Button size="sm" className="!bg-[#00AEEF]" onClick={openUpdateStatusModal}>
                                    Update status
                                </Button>
                            )
                        }
                        <IconX size={20} color="#2B2B2B" className='cursor-pointer' onClick={closeWithdrawalView} />
                    </div>
                </div>
            </div>
            <div className='px-5 py-2'>
                <p className='text-[15px] font-semibold mb-2'>Withdrawal Request Info</p>
                <div className='grid grid-cols-3 gap-4 border border-[#c5c5c5] p-2 rounded-md'>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Receving Amount</p>
                        <p className='text-[13px] text-[#2b2b2b]'>₹ {singleWithdrawalData?.amount?.toFixed(2)}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Created Date</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{dayjs(singleWithdrawalData?.createdAt).format('DD/MM/YYYY')}</p>
                    </div>
                </div>
            </div>
            <div className='px-5 py-2'>
                <p className='text-[15px] font-semibold mb-2'>Customer Details</p>
                <div className='grid grid-cols-3 gap-4 border border-[#c5c5c5] p-2 rounded-md'>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Name</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_details?.name}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Email</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_details?.email}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Contact Info</p>
                        <p className='text-[13px] text-[#2b2b2b]'>+{singleWithdrawalData?.user_details?.phone_code} {singleWithdrawalData?.user_details?.phone}</p>
                    </div>
                </div>
            </div>
            <div className='px-5 py-2'>
                <p className='text-[15px] font-semibold mb-2'>Customer Bank Details</p>
                <div className='grid grid-cols-3 gap-4 border border-[#c5c5c5] p-2 rounded-md'>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Account Holder Name</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_bank_details?.account_holder_name}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Bank Name</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_bank_details?.bank_name}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Branch Name</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_bank_details?.branch_name}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>Account Number</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_bank_details?.account_no}</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[11px] text-[#2b2b2b]/60'>IFSC Code</p>
                        <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.user_bank_details?.ifsc_code}</p>
                    </div>
                </div>
            </div>

            {
                singleWithdrawalData.status === 'Completed' &&
                <div className='px-5 py-2'>
                    <p className='text-[15px] font-semibold mb-2'>Payment Details</p>
                    <div className='grid grid-cols-3 gap-4 border border-[#c5c5c5] p-2 rounded-md'>
                        <div className='flex flex-col gap-1'>
                            <p className='text-[11px] text-[#2b2b2b]/60'>Transaction Id</p>
                            <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.transaction_id}</p>
                        </div>
                        <div className='flex flex-col gap-1'>
                            <p className='text-[11px] text-[#2b2b2b]/60'>Payment Method</p>
                            <p className='text-[13px] text-[#2b2b2b]'>{singleWithdrawalData?.payment_method}</p>
                        </div>
                        <div className='flex flex-col gap-1'>
                            <p className='text-[11px] text-[#2b2b2b]/60'>Receipt</p>
                            <button
                                className="px-2 py-2 bg-blue-600 text-white text-[12px] cursor-pointer font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 ease-in-out flex items-center gap-2"
                                onClick={() => window.open(singleWithdrawalData?.receipt_url, '_blank')}
                            >
                                📄 Download Receipt
                            </button>
                        </div>
                    </div>
                </div>
            }
            {
                singleWithdrawalData.status === 'Cancelled' &&
                <div className='px-5 py-2'>
                    <p className='text-[16px] font-semibold mb-2'>Cancellation Details</p>
                    <div className='bg-red-400 p-2 rounded-md flex flex-col gap-2'>
                        <p className='text-[#fff] text-sm'>{singleWithdrawalData?.cancel_reason}</p>
                    </div>
                </div>
            }
            {
                isLoadingEffect &&
                <div className='absolute top-0 left-0 w-full h-screen bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                    <Loadingoverlay visible={isLoadingEffect} overlayBg='' />
                </div>
            }
            <div className='px-5'>
                {
                    errorMessage !== '' &&
                    <Errorpanel
                        errorMessages={errorMessage}
                    />
                }
            </div>

            <Modal
                open={updateStatusModal}
                onClose={clodeUpdateStatusModal}
                size="md"
                withCloseButton={false}
                containerClassName="relative z-[9999] overflow-y-auto max-h-[80vh]"
            >
                {updateStatusModal &&
                    <Updatestatusmodel
                        clodeUpdateStatusModal={clodeUpdateStatusModal}
                        withdrawalUId={withdrawalUId}
                        refreshSingleWithdrawalData={refreshSingleWithdrawalData}
                        refreshwithdrawalsData={refreshwithdrawalsData}
                    />
                }
            </Modal>
        </div>
    )
}

export default Withdrawalviewwrapper