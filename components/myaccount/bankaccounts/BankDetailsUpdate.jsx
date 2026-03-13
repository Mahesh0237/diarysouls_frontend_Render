'use client'
import { useEffect, useState } from 'react';
import React from 'react';
import Userapi from '@/components/api/Userapi';
import Errorpanel from '@/components/shared/Errorpanel';
import { toast } from 'react-toastify';
import { IconX } from '@tabler/icons-react';
import { useUserDetails } from '@/components/zustand/useUserDetails';
import { Button, Card, Loadingoverlay, NumberInput, Textinput } from '@nayeshdaggula/tailify';

function BankDetailsUpdate({ closeEditbankmodal, refreshBankAccounts, bankAccountId }) {
    const userInfo = useUserDetails((state) => state.user_info);
    const access_token = useUserDetails((state) => state.access_token);
    const user_id = userInfo?.user_id || null;

    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const handleName = (e) => {
        setName(e.target.value);
        setNameError('');
    };

    const [accountNo, setAccountNo] = useState('');
    const [accountNoError, setAccountNoError] = useState('');
    const handleAccountNo = (value) => {
        setAccountNo(value);
        setAccountNoError('');
    };

    const [reAccountNo, setReAccountNo] = useState('');
    const [reAccountNoError, setReAccountNoError] = useState('');
    const handleReAccountNo = (value) => {
        setReAccountNo(value);
        setReAccountNoError('');
    };

    const [bankName, setBankName] = useState('');
    const [bankNameError, setBankNameError] = useState('');
    const handleBankName = (e) => {
        setBankName(e.target.value);
        setBankNameError('');
    };

    const [ifscCode, setIfscCode] = useState('');
    const [ifscCodeError, setIfscCodeError] = useState('');
    const handleIfscCode = (e) => {
        setIfscCode(e.target.value);
        setIfscCodeError('');
    };

    const [branchName, setBranchName] = useState('');
    const [branchNameError, setBranchNameError] = useState('');
    const handleBranchName = (e) => {
        setBranchName(e.target.value);
        setBranchNameError('');
    };

    const [isLoadingEffect, setIsLoadingEffect] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onSubmit = async (e) => {
        e.preventDefault();
        setIsLoadingEffect(true);

        if (name === '') {
            setNameError('Account Holder Name is required');
            setIsLoadingEffect(false);
            return;
        }
        if (accountNo === '') {
            setAccountNoError('Account Number is required');
            setIsLoadingEffect(false);
            return;
        }
        if (reAccountNo === '') {
            setReAccountNoError('Re-enter Account Number is required');
            setIsLoadingEffect(false);
            return;
        }
        if (reAccountNo !== accountNo) {
            setReAccountNoError('Account numbers is not matching');
            setIsLoadingEffect(false);
            return;
        }
        if (ifscCode === '') {
            setIfscCodeError('IFSC Code is required');
            setIsLoadingEffect(false);
            return;
        }      

        Userapi.post('edituserbankdetails', {
            user_bank_account_id: bankAccountId,
            user_id: user_id,
            account_holder_name: name,
            account_no: accountNo,
            bank_name: bankName,
            ifsc_code: ifscCode,
            branch_name: branchName
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((response) => {
                setIsLoadingEffect(false);
                let data = response.data;
                if (data.status === 'error') {
                    let finalresponse = {
                        'message': data.message,
                        'server_res': data
                    };
                    setErrorMessage(finalresponse);
                    setIsLoadingEffect(false);
                    return false;
                }
                toast.success('Bank details updated successfully', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                });
                closeEditbankmodal();
                refreshBankAccounts();
                return false;
            })
            .catch((error) => {
                console.error('Error:', error);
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
            });
    };

    const getUserBankAccountDetails = async (bankid) => {
        setIsLoadingEffect(true);
        Userapi.get(`getsinglebankaccountdetails`, {
            params: {
                bank_account_id: bankid,
                user_id: user_id
            },
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((response) => {
                setIsLoadingEffect(false);
                let data = response.data;
                if (data.status === 'error') {
                    let finalresponse = {
                        'message': data.message,
                        'server_res': data
                    };
                    setErrorMessage(finalresponse);
                    setIsLoadingEffect(false);
                    return false;
                }
                setName(data?.bank_details?.account_holder_name || '');
                setAccountNo(data?.bank_details?.account_no || '');
                setReAccountNo(data?.bank_details?.account_no || '');
                setBankName(data?.bank_details?.bank_name || '');
                setIfscCode(data?.bank_details?.ifsc_code || '');
                setBranchName(data?.bank_details?.branch_name || '');
                return false;
            })
            .catch((error) => {
                console.error('Error:', error);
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
            });
    }

    useEffect(() => {
        getUserBankAccountDetails(bankAccountId);
    }, [bankAccountId]);

    return (
        <React.Fragment>
            <Card className='' withBorder={false}>
                <Card.Section className='!px-0 !pt-0 pb-2'>
                    <div className="flex justify-between items-center">
                        <p className="text-[#044093] font-bold text-xl md:text-[20px] max-sm:text-[17px] 2xl:text-[32px] 2xl:font-semibold">Update Bank Details</p>
                        <Button onClick={closeEditbankmodal} className='!px-0 focus:outline-none border-none' variant='transparent'>
                            <IconX size={20} color='#044093' className='3xl:size-8' />
                        </Button>
                    </div>
                </Card.Section>
                <Card.Section withBorder className="!px-0 !border-b-0 pb-1">
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full pb-2'>
                        <Textinput
                            label='Account Holder Name'
                            placeholder="Enter account holder name"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={name}
                            onChange={(e) => handleName(e)}
                            error={nameError}
                        />
                        <NumberInput
                            label='Account Number'
                            placeholder="Enter account number"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={accountNo}
                            onChange={(e) => handleAccountNo(e)}
                            error={accountNoError}
                        />
                        <NumberInput
                            label='Re-enter Account Number'
                            placeholder="Re-enter account number"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={reAccountNo}
                            onChange={(e) => handleReAccountNo(e)}
                            error={reAccountNoError}
                        />

                        <Textinput
                            label='Bank Name'
                            placeholder="Enter bank name"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={bankName}
                            onChange={(e) => handleBankName(e)}
                            error={bankNameError}
                        />
                        <Textinput
                            label='IFSC Code'
                            placeholder="Enter IFSC Code"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={ifscCode}
                            onChange={(e) => handleIfscCode(e)}
                            error={ifscCodeError}
                        />
                        <Textinput
                            label='Branch Name(optional)'
                            placeholder="Enter branch name"
                            labelClassName='text-sm font-medium font-sans 3xl:text-[20px]'
                            inputClassName='focus:ring-0 focus:border-[#044093] focus:outline-none 3xl:text-[20px]'
                            value={branchName}
                            onChange={(e) => handleBranchName(e)}
                            error={branchNameError}
                        />
                    </div>
                </Card.Section>
                <Button
                    variant="transparent"
                    onClick={onSubmit}
                    disabled={isLoadingEffect}
                    className="!flex !ml-auto !px-3 text-[14px] !border-none !focus:outline-0 !focus:ring-0 focus:ring-offset-0 !bg-[#044093] !text-white !py-2 3xl:text-[21px]"
                >
                    Submit
                </Button>
            </Card>
            {isLoadingEffect && (
                <div className="absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50">
                    <Loadingoverlay visible={isLoadingEffect} overlayBg="" />
                </div>
            )}
            {
                errorMessage !== "" &&
                <Errorpanel errorMessages={errorMessage} />
            }
        </React.Fragment>
    );
}

export default BankDetailsUpdate;
