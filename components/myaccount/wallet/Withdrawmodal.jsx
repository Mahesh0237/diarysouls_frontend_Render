'use client'
import React, { useEffect, useState } from 'react'
import Errorpanel from '@/components/shared/Errorpanel';
import { IconCoins, IconInfoTriangleFilled, IconX } from '@tabler/icons-react'
import { Button, Select, Text, Textinput } from '@nayeshdaggula/tailify'
import { useUserDetails } from '@/components/zustand/useUserDetails';
import Userapi from '@/components/api/Userapi';
import { toast } from 'react-toastify';

function Withdrawmodal({ closeWithdrawModal, refreshWithdrwalHistory, availableAmount, refreshAvailableAmount }) {
    const userInfo = useUserDetails((state) => state.user_info);
    const user_id = userInfo?.user_id;
    const access_token = useUserDetails((state) => state.access_token);

    const [isLoadingEffect, setIsLoadingEffect] = useState(false);
    const [errorMeaaage, setErrorMeaaage] = useState('');

    const [amount, setAmount] = useState("");
    const [amountError, setAmountError] = useState('');
    const handleAmount = (e) => {
        let value = e.target.value;

        setAmount(value);
        setAmountError('');
    };

    const [bankAccount, setBankAccount] = useState(null);
    const [bankAccountNumber, setBankAccountNumber] = useState('');
    const [ifscCode, setIfscCode] = useState('');
    const [bankAccountError, setBankAccountError] = useState('');
    const updateBankAccount = (value) => {
        setBankAccount(value);
        setBankAccountError('');
        let selectedBank = bankAccounts.find((bank) => bank.value === value);
        if (selectedBank) {
            setBankAccountNumber(selectedBank?.bank_account_number);
            setIfscCode(selectedBank?.ifsc_code);
        } else {
            setBankAccountNumber('');
            setIfscCode('');
        }
    }

    const [bankAccounts, setBankAccounts] = useState([]);
    const [bankAccountsLoading, setBankAccountsLoading] = useState(false);
    async function getBankAccounts() {
        setBankAccountsLoading(true);
        Userapi.get('/getuserbankaccount', {
            params: {
                user_id: user_id
            },
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((res) => {
                let data = res.data;
                if (data.status === 'error') {
                    setBankAccountsLoading(false);
                    let finalresponse = {
                        status: 'error',
                        message: data.message
                    }
                    setErrorMeaaage(finalresponse);
                }
                setBankAccounts(data?.allbanks_list || []);
                setBankAccountsLoading(false);
                return false;
            }).catch((err) => {
                console.log(err);
                let finalresponse = {
                    status: 'error',
                    message: err.message
                }
                setErrorMeaaage(finalresponse);
                setBankAccountsLoading(false);
                return false;
            })
    }

    useEffect(() => {
        getBankAccounts()
    }, [])


    const withdrawalcoins = () => {
        setIsLoadingEffect(true);
        if (!amount || amount > availableAmount) {
            setAmountError('Please enter a valid amount to withdraw.');
            setIsLoadingEffect(false);
            return false;
        }

        if (!bankAccount) {
            setBankAccountError('Please select bank account to proceed further.');
            setIsLoadingEffect(false);
            return false;
        }

        Userapi.post('/withdrawalrequest', {
            user_id: user_id,
            amount: amount,
            user_bank_account_id: bankAccount,
        })
            .then((res) => {
                let data = res.data;
                if (data.status === 'error') {
                    let finalresponse = {
                        status: 'error',
                        message: data.message
                    }
                    setIsLoadingEffect(false);
                    setErrorMeaaage(finalresponse);
                    return false;
                }
                toast.success(data?.message);
                setIsLoadingEffect(false);
                refreshWithdrwalHistory();
                refreshAvailableAmount()
                closeWithdrawModal();
                return false;
            })
            .catch((error) => {
                console.log(error);
                let finalresponse = {
                    status: 'error',
                    message: error.message
                }
                setIsLoadingEffect(false);
                setErrorMeaaage(finalresponse);
                return false;
            })
    }

    return (
        <>
            <div className='px-2 rounded-lg flex flex-col w-full'>
                <div className='flex justify-between items-center text-[#2B2B2B] border-b pb-2'>
                    <p className='font-semibold 3xl:text-[22px]'>Withdrawal Amount</p>
                    <IconX size={20} stroke={1.5} color="#2B2B2B" onClick={closeWithdrawModal} className="cursor-pointer 3xl:size-8" />
                </div>
                <div className="flex flex-col gap-4 my-3">
                    <p className='flex text-[16px] 3xl:text-[20px]'><span className="font-semibold">Available Amount :</span> <IconCoins size={24} color='#FFD700' className='mx-1' /> ₹ {parseInt(availableAmount).toFixed(2) || 0}</p>
                    <Textinput
                        inputClassName='3xl:text-[20px]'
                        label='Enter amount to withdraw'
                        labelClassName='3xl:text-[20px]'
                        type='number'
                        placeholder='Enter amount to withdraw'
                        value={amount}
                        onChange={handleAmount}
                        error={amountError}
                    />
                    {
                        bankAccounts.length !== 0 ?
                            <div className=' relative'>
                                <Select
                                    label='Select Bank'
                                    labelClass='3xl:text-[20px]'
                                    placeholder='Select Class'
                                    data={bankAccounts}
                                    searchable
                                    withAsterisk
                                    selectWrapperClass="shadow-none 3xl:text-[20px]"
                                    dropDownListClass='3xl:text-[20px]'
                                    dropDownClass=" mx-auto border-[#2B2B2B99]/60"
                                    value={bankAccount}
                                    onChange={updateBankAccount}
                                    error={bankAccountError}
                                />
                                {
                                    bankAccountsLoading &&
                                    <Text className='absolute top-1/2 right-2 transform -translate-y-1/2 bg-[#fff] px-2 py-1 rounded-sm text-[#000] 3xl:text-[18px]'>
                                        Loading Bank Accounts...
                                    </Text>
                                }
                                {
                                    bankAccount &&
                                    <div className='flex flex-row gap-10 items-center mt-2'>
                                        <div className='flex flex-col gap-2'>
                                            <p className='text-sm font-semibold 3xl:text-[20px]'>Bank Account Number</p>
                                            <p className='text-sm 3xl:text-[20px]'>{bankAccountNumber}</p>
                                        </div>
                                        <div className='flex flex-col gap-2'>
                                            <p className='text-sm font-semibold 3xl:text-[20px]'>IFSC Code</p>
                                            <p className='text-sm 3xl:text-[20px]'>{ifscCode}</p>
                                        </div>
                                    </div>
                                }
                            </div>
                            :
                            // <div className='bg-[#ff0000] p-2 rounded-md flex flex-col gap-2'>
                            //     <p className='text-[#fff] text-sm 3xl:text-[20px]'>No bank accounts found, please add bank account to proceed further.</p>
                            // </div>
                            <div className="bg-red-100 border border-red-300 p-3 rounded-md flex items-start gap-2">
                                <IconInfoTriangleFilled size={30} className=" text-red-600" />
                                <p className="text-red-700 text-sm 3xl:text-[20px]">
                                    No bank accounts found, please add a bank account to proceed further.
                                </p>
                            </div>

                    }
                </div>
                <Button onClick={withdrawalcoins} disabled={isLoadingEffect} className="!flex !ml-auto !px-5 !py-1.5 mt-2 rounded !bg-[#044093] !max-md:w-full text-[14px] 3xl:text-[21px]">
                    Withdraw
                </Button>
            </div>
            {errorMeaaage && <Errorpanel errorMessages={errorMeaaage} />}
        </>

    )
}

export default Withdrawmodal