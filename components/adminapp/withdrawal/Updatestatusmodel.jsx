// import Walletapi from '@/components/api/Walletapi'
import Withdrawalapi from '@/components/api/Withdrawalapi'
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails'
// import { useSuperUserDetails } from '@/components/zustand/useSuperUserDetails'
import { Button, Fileinput, Select, Textinput } from '@nayeshdaggula/tailify'
import { IconFile, IconX } from '@tabler/icons-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

function Updatestatusmodel({ clodeUpdateStatusModal, withdrawalUId, refreshSingleWithdrawalData, refreshwithdrawalsData }) {
    // const access_token = useSuperUserDetails((state) => state.access_token)
    const access_token = useEmployeDetails((state) => state.access_token);

    const [isLoadingEffect, setIsLoadingEffect] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const [transactionId, setTransactionId] = useState('')
    const [transactionIdError, setTransactionIdError] = useState('')
    const updateTransactionId = (e) => {
        setTransactionId(e.target.value)
        setTransactionIdError('')
    }
    const [paymentMethod, setPaymentMethod] = useState('')
    const [paymentMethodError, setPaymentMethodError] = useState('')
    const updatePaymentMethod = (value) => {
        setPaymentMethod(value)
        setPaymentMethodError('')
    }
    const [receipt, setReceipt] = useState(null)
    const [receiptPreview, setReceiptPreview] = useState(null)
    const [receiptFileType, setReceiptFileType] = useState('')
    const [receiptFileName, setReceiptFileName] = useState('')
    const [receiptError, setReceiptError] = useState('')
    const updateReceipt = (event) => {
        setReceiptError('')
        const file = event.target.files;
        if (file[0]) {
            const fileUrl = URL.createObjectURL(file[0]);
            let fileType = file[0].type.split('/')[1]
            if (fileType !== 'jpeg' && fileType !== 'jpg' && fileType !== 'png' && fileType !== 'pdf') {
                setReceiptError('Please upload a valid image or PDF file.')
                return
            }
            setReceiptFileType(fileType)
            setReceiptFileName(file[0].name)
            setReceipt(file[0])
            setReceiptPreview(fileUrl)
        }
    }

    const handleRemove = () => {
        setReceipt(null)
        setReceiptPreview(null)
        setReceiptError('')
    };

    const handleUpdateStatus = async () => {
        setIsLoadingEffect(true)

        if (!transactionId) {
            setTransactionIdError('Transaction ID is required')
            setIsLoadingEffect(false)
            return
        }
        if (!paymentMethod) {
            setPaymentMethodError('Payment Method is required')
            setIsLoadingEffect(false)
            return
        }
        if (!receipt) {
            setReceiptError('Receipt is required')
            setIsLoadingEffect(false)
            return
        }

        const formData = new FormData()
        formData.append('withdrawalUId', withdrawalUId)
        formData.append('transactionId', transactionId)
        formData.append('paymentMethod', paymentMethod)
        formData.append('receipt', receipt)

        Withdrawalapi.post('/updatewithdrawalstatus', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${access_token}`
            },
        })
            .then((res) => {
                let data = res.data
                setIsLoadingEffect(false)
                if (data.status === "error") {
                    let finalResponse = {
                        "message": data.message,
                    }
                    setErrorMessage(finalResponse)
                    setIsLoadingEffect(false)
                }
                if (data.status === "success") {
                    toast.success(data.message)
                    setIsLoadingEffect(false)
                    clodeUpdateStatusModal()
                    refreshSingleWithdrawalData()
                    refreshwithdrawalsData()
                }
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

    return (
        <>
            <div className='px-2 rounded-lg flex flex-col w-full'>
                <div className='flex justify-between items-center text-[#2B2B2B] border-b pb-2'>
                    <p className='font-semibold'>Update Status</p>
                    <IconX size={20} stroke={1.5} color="#2B2B2B" onClick={clodeUpdateStatusModal} className="cursor-pointer" />
                </div>
                <div className="flex flex-col gap-4 my-3">
                    <Textinput
                        label='Transaction ID'
                        placeholder='Enter Transaction ID'
                        className=' !bg-[#ffffff]'
                        inputClassName=' !bg-[#ffffff]'
                        value={transactionId}
                        onChange={updateTransactionId}
                        error={transactionIdError}
                    />
                    <Select
                        label='Payment Method'
                        placeholder='Select Payment Method'
                        className=' !bg-[#ffffff]'
                        data={[
                            { value: 'online', label: 'Online' },
                            // { value: 'cash', label: 'Cash' },
                            { value: 'card', label: 'Card' },
                        ]}
                        value={paymentMethod}
                        onChange={updatePaymentMethod}
                        error={paymentMethodError}
                    />
                    <Fileinput
                        accept="image/png,image/jpeg,application/pdf"
                        label='Upload Receipt'
                        labelClassName='text-black !font-semibold text-sm'
                        placeholder='Upload Receipt'
                        className=' !bg-[#ffffff]'
                        inputClassName=' !bg-[#ffffff]'
                        value={receipt}
                        onChange={updateReceipt}
                        error={receiptError}
                    />
                    {receiptPreview && (
                        <div className="w-[70px] h-[70px] relative flex items-center justify-center bg-gray-200 rounded-md p-2">
                            {receiptFileType === "pdf" ? (
                                <div className="flex flex-col items-center">
                                    <IconFile size={24} />
                                    <p className="text-xs text-center">{receiptFileName}</p>
                                </div>
                            ) : (
                                <Image
                                    src={receiptPreview}
                                    alt="preview"
                                    className="w-full h-full object-cover rounded-md"
                                    width={50}
                                    height={50}
                                />
                            )}
                            <div className="absolute top-0 right-0 bg-[#000000] rounded-md cursor-pointer p-[2px]">
                                <IconX onClick={handleRemove} color="white" size={10} />
                            </div>
                        </div>
                    )}
                </div>
                <Button onClick={handleUpdateStatus} className="!flex !ml-auto !px-5 !py-1.5 mt-2 rounded !bg-[#00AEEF] !max-md:w-full">
                    Update
                </Button>
            </div>
        </>
    )
}

export default Updatestatusmodel