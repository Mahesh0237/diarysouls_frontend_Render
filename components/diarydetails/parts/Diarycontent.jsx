'use client'
import Diariesapi from '@/components/api/Diariesapi';
import { useUserDetails } from '@/components/zustand/useUserDetails';
import { Button, Loadingoverlay } from '@nayeshdaggula/tailify';
import { IconCaretLeftFilled, IconCaretRightFilled, IconEye, IconShare, IconThumbUp, IconThumbUpFilled } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify'
import React, { useState } from 'react'
import Userdashboardapi from '@/components/api/Userdashboardapi';
import logo from "@/public/assets/logo.svg";

const razorpay_key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

function Diarycontent({ totalPages, uid, currentPageno, is_logged, user_uid, diaryPageDetails, getSingleViewDairyData, diary_access_token, sender_uid, contributedBy, handleShareCount, openSubscribeModal, refreshDiaryData }) {
    const userInfo = useUserDetails((state) => state.user_info);
    const access_token = useUserDetails(state => state.access_token);
    const [errorMessage, setErrorMessage] = useState(null);
    const [isLoadingEffect, setIsLoadingEffect] = useState(false);
    const [currentPage, setCurrentPage] = useState(parseInt(currentPageno) || 1);
    const router = useRouter();

    const handleShare = () => {
        if (navigator.share) {
            const shareUrl = currentPage === 1
                ? `${window.location.origin}/diarydetails/${uid}/${currentPage}`
                : window.location.href;

            navigator.share({
                title: 'Check out this link!',
                url: shareUrl,
            }).catch((error) => console.log('Sharing failed', error));
            handleShareCount(currentPage)
        } else {
            alert('Share not supported on this browser. Please copy the URL manually.');
        }
    };

    const handleSubmitLikeDiaryPage = () => {
        if (is_logged !== "true") {
            toast.error('Please login to like the diary')
            return;
        }
        setIsLoadingEffect(false);
        Diariesapi.post('likediarypage', {
            currentPageno: currentPageno,
            useruid: user_uid,
            diary_uid: uid,
        }, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`,
            }
        })
            .then((res) => {
                const data = res.data;
                if (data.status === 'error') {
                    const finalresponse = {
                        status: 'error',
                        message: data.message
                    }
                    setErrorMessage(finalresponse);
                    setIsLoadingEffect(false);
                    return false;
                }
                getSingleViewDairyData(uid, user_uid, diary_access_token, sender_uid, currentPageno)
                return false;
            }).catch((error) => {
                const finalresponse = {
                    status: 'error',
                    message: error.message
                }
                setErrorMessage(finalresponse);
                setIsLoadingEffect(false);
                return false;
            })
    }

    const formatCount = (count) => {
        if (count >= 10000000) {
            return (count / 10000000).toFixed(1) + 'Cr';
        }
        if (count >= 100000) {
            return (count / 100000).toFixed(1) + 'L';
        }
        if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'k';
        }
        return count?.toString();
    };

    function loadScript(src) {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }

    const handlePayOrder = async (existingOrderId, amount, diaryid) => {
        if (!existingOrderId) {
            alert("No pending order found");
            return;
        }

        setIsLoadingEffect(true);
        try {
            const razorpayLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
            if (!razorpayLoaded) throw new Error('Razorpay SDK failed to load.');

            const options = {
                key: razorpay_key,
                amount: amount * 100,
                currency: 'INR',
                name: 'Diary Souls',
                description: 'Subscription diary',
                order_id: existingOrderId,
                modal: {
                    ondismiss: function () {
                        alert('Payment was cancelled.');
                        refreshDiaryData();
                    }
                },
                handler: async function (response) {
                    // Only proceed if payment_id is present
                    const verifyRes = await Diariesapi.post('paymentverification', {
                        user_id: userInfo?.user_id || null,
                        totalAmount: amount,
                        diary_id: diaryid,
                        paymentdata: {
                            amount: amount * 100,
                            razorpay_order_id: response.razorpay_order_id,
                        },
                        response,
                    });

                    if (verifyRes?.data?.status === 'success') {
                        toast.success("payment has been completed successfully")
                        refreshDiaryData();
                    } else {
                        throw new Error(verifyRes?.data?.message);
                    }
                },
                prefill: {
                    name: userInfo.name || 'User',
                    email: userInfo.email || '',
                    contact: userInfo?.phone_number
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (err) {
            setErrorMessage(err.message || 'Something went wrong');
        } finally {
            setIsLoadingEffect(false);
        }
    };

    const handleCancelOrder = (order_id) => {
        setIsLoadingEffect(true);
        Userdashboardapi.post("ordercancel", {
            order_id: order_id,
        })
            .then((res) => {
                let data = res.data;
                if (data.status === "error") {
                    let finalresponse = {
                        status: "error",
                        message: data.message,
                    };
                    setIsLoadingEffect(false);
                    setErrorMessage(finalresponse);
                    return false;
                }
                toast.success("Payment has been cancelled successfully")
                setIsLoadingEffect(false);
                refreshDiaryData();
                return false;
            })
            .catch((error) => {
                console.log(error);
                let finalresponse = {
                    status: "error",
                    message: error.message,
                };
                setIsLoadingEffect(false);
                setErrorMessage(finalresponse);
                return false;
            });
    };

    return (
        <>
            <div className='relative flex flex-col h-full'>
                <div className={`grid grid-cols-12 items-center bg-white px-6 py-3  ${contributedBy ? "py-10" : "py-3"} border border-gray-200`}>
                    {contributedBy && <p className="absolute top-2 left-6 text-[14px] font-semibold text-[#044093]">Contributed By: <span className='text-[#2b2b2b]'>{contributedBy}</span></p>}
                    <div className="order-3 md:order-1 col-span-12 lg:col-span-4 flex gap-2 items-center justify-center md:items-start md:justify-start mt-4 md:mt-0">
                        <div onClick={handleSubmitLikeDiaryPage} className={`flex items-center justify-center cursor-pointer gap-4 text-sm px-4 py-2 rounded-sm
    ${is_logged !== "true"
                                ? 'bg-white border border-[#040993]'
                                : diaryPageDetails.isuserlikedPage
                                    ? 'bg-[#044093]'
                                    : 'bg-[#fff] border border-[#040993]'
                            }`}
                        > <div className="flex flex-row items-center gap-1">
                                {(is_logged !== "true" || !diaryPageDetails?.isuserlikedPage) ? (
                                    <IconThumbUp className="w-4 h-4 text-[#040993] 2xl:w-7 2xl:h-7" />
                                ) : (
                                    <IconThumbUpFilled className="w-4 h-4 text-amber-300 2xl:w-7 2xl:h-7" />
                                )}
                                <p className={`text-[12px] 2xl:text-[20px] 2xl:gap-1 ${is_logged !== "true" ? 'text-[#040993]' : (diaryPageDetails.isuserlikedPage ? 'text-[#fff]' : 'text-[#040993]')}`}>
                                    {formatCount(diaryPageDetails?.pagelikesCount)}
                                </p>

                            </div>
                        </div>
                        <Button
                            variant='default'
                            className="flex items-center justify-center text-[12px] !text-[#044093] !border-1 !border-[#044093] cursor-pointer 2xl:text-[26px] !rounded-sm"
                            onClick={handleShare}
                        >
                            <IconShare className='h-3.5 w-6 2xl:h-6 2xl:w-11' />
                            {formatCount(diaryPageDetails?.pagesharecount || 0)}
                        </Button>
                        <div
                            className="flex items-center justify-center text-[12px] !text-[#044093] !border-1 !border-[#044093] 2xl:text-[26px] !rounded-sm p-2"
                        >
                            <IconEye className='h-3.5 w-6 2xl:h-6 2xl:w-11' />
                            {formatCount(diaryPageDetails?.pageviewscount || 0)}
                        </div>
                    </div>
                    <div className="order-1 md:order-2 col-span-6 lg:col-span-4  flex items-start justify-start md:items-center md:justify-center">
                        <p className='font-serif'>Page: No. {currentPage}</p>
                    </div>
                    <div className="order-2 md:order-3 col-span-6 lg:col-span-4 flex justify-end items-center space-x-2">
                        <p className="flex items-center justify-center text-sm font-bold w-fit h-fit bg-[#fff] text-[#044093] rounded-sm font-sans">
                            {currentPage}/{totalPages}
                        </p>
                        <Button
                            variant='default'
                            className={`!p-1 !border-[#d4c9c9cc] !bg-[#f1f5f9] !rounded-sm ${currentPage === 1 ? ' !border-[#2b2b2b99] !bg-[#fff]' : '!border-[#044093]'}`}
                            onClick={() => {
                                if (currentPage > 1) {
                                    const newPage = currentPage - 1;
                                    setCurrentPage(newPage);
                                    router.push(`/diarydetails/${uid}/${newPage}`);
                                }
                            }}
                            disabled={currentPage === 1}
                        >
                            <IconCaretLeftFilled
                                color={currentPage === 1 ? '#2b2b2b99' : '#044093'}
                                className={`${currentPage === 1 ? 'cursor-not-allowed' : 'cursor-pointer'} h-5 w-fit 2xl:h-8`}
                            />
                        </Button>
                        <Button
                            variant='default'
                            className={`!p-1 !border-[#d4c9c9cc] !bg-[#f1f5f9] !rounded-sm ${currentPage === totalPages ? ' !border-[#2b2b2b99] !bg-[#fff]' : '!border-[#044093]'}`}
                            onClick={() => {
                                if (currentPage < totalPages) {
                                    const newPage = currentPage + 1;
                                    setCurrentPage(newPage);
                                    router.push(`/diarydetails/${uid}/${newPage}`);
                                }
                            }}
                            disabled={currentPage === totalPages}
                        >
                            <IconCaretRightFilled
                                color={currentPage === totalPages ? '#2b2b2b99' : '#044093'}
                                className={`${currentPage === totalPages ? 'cursor-not-allowed' : 'cursor-pointer'} h-5 w-fit 2xl:h-8`}
                            />
                        </Button>
                    </div>
                </div>

                <div className=" px-6 mt-4 min-h-[400px]">
                    {
                        diaryPageDetails?.diary_subscription_status === "diary_not_subscribed" ?
                            <>
                                <div className="flex flex-row justify-center items-center h-full my-[10px] mx-[5px]">
                                    <div className='w-[100%] md:w-[80%] flex flex-col items-center justify-center h-[230px] bg-[#e6f0ff] rounded-md px-5'>
                                        <h1 className='text-2xl font-bold text-red-500'>Access Denied..!!!</h1>
                                        <p className='text-gray-700 text-[18px] xs:text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[22px] font-[700] text-center'>You are not subscribed to this diary to access for the other pages to read, please click the below button to subscribe the diary.</p>
                                        {
                                            diaryPageDetails?.order_details !== null ?
                                                <>
                                                    <p className='text-red-500'>Order created. You can pay or cancel using the buttons below.</p>
                                                    <div className="flex gap-2 justify-center items-center mt-2">
                                                        <button
                                                            onClick={() => handlePayOrder(diaryPageDetails?.order_details?.razorpay_order_id, diaryPageDetails?.order_details?.amount, diaryPageDetails?.order_details.diary_id)}
                                                            className="cursor-pointer px-2 py-1 w-20 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                        >
                                                            Pay
                                                        </button>
                                                        <button
                                                            onClick={() => handleCancelOrder(diaryPageDetails?.order_details?.razorpay_order_id)}
                                                            className="cursor-pointer px-2 py-1 w-20 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </>
                                                :
                                                <div className='flex flex-row gap-4 mt-4'>
                                                    <Button className='!bg-[#044093] text-white px-6 py-2 rounded-md' onClick={openSubscribeModal}>Subscribe</Button>
                                                </div>

                                        }
                                    </div>
                                </div>
                            </>
                            :
                            diaryPageDetails?.diary_subscription_status === "diary_subscription_expired" ?
                                <>
                                    <div className="flex flex-row justify-center items-center h-full my-[10px] mx-[5px]">
                                        <div className='w-[100%] md:w-[80%] flex flex-col items-center justify-center h-[230px] bg-[#e6f0ff] rounded-md px-5'>
                                            <h1 className='text-2xl font-bold text-red-500'>Diary Subscription Ended..!!!</h1>
                                            <p className='text-gray-700 text-[18px] xs:text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[22px] font-[700] text-center'>Your subscription has been ended to this diary to access for the other pages to read, pls click the below button to subscribe the diary.</p>
                                            {/* <div className='flex flex-row gap-4 mt-4'>
                                                <Button className='!bg-[#044093] text-white px-6 py-2 rounded-md' onClick={openSubscribeModal}>Subscribe</Button>
                                            </div> */}
                                            {
                                                diaryPageDetails?.order_details !== null ?
                                                    <>
                                                        <p className='text-red-500'>Order created. You can pay or cancel using the buttons below.</p>
                                                        <div className="flex gap-2 justify-center items-center mt-2">
                                                            <button
                                                                onClick={() => handlePayOrder(diaryPageDetails?.order_details?.razorpay_order_id, diaryPageDetails?.order_details?.amount, diaryPageDetails?.order_details.diary_id)}
                                                                className="cursor-pointer px-2 py-1 w-20 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                            >
                                                                Pay
                                                            </button>
                                                            <button
                                                                onClick={() => handleCancelOrder(diaryPageDetails?.order_details?.razorpay_order_id)}
                                                                className="cursor-pointer px-2 py-1 w-20 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </>
                                                    :
                                                    <div className='flex flex-row gap-4 mt-4'>
                                                        <Button className='!bg-[#044093] text-white px-6 py-2 rounded-md' onClick={openSubscribeModal}>Subscribe</Button>
                                                    </div>

                                            }
                                        </div>
                                    </div>
                                </>
                                :
                                <>
                                    {
                                        diaryPageDetails?.content === "" || diaryPageDetails?.content === null || diaryPageDetails?.content === undefined ?
                                            <div className="flex items-center justify-center h-full w-full leading-[24px]">
                                                <p className="text-center text-[16px] font-semibold">No content available for this diary page.</p>
                                            </div>

                                            :
                                            <div
                                                className="h-full space-y-6 font-medium text-[#2B2B2B] text-justify text-[12px] leading-[24px] text-wrap 2xl:text-[20px]"
                                                style={{ fontFamily: 'Roboto, sans-serif' }}
                                                dangerouslySetInnerHTML={{ __html: diaryPageDetails?.content }}

                                            ></div>
                                    }
                                </>
                    }
                </div>
                <div className="mt-auto flex justify-end items-center space-x-2 p-6">
                    <div className="flex items-center justify-center p-1 text-sm font-semibold w-fit h-fit bg-[#fff] text-[#044093] rounded-sm">
                        <p className='text-sm font-[400] pr-1'>page.no:</p> {currentPage}/{totalPages}
                    </div>
                    <Button
                        variant='default'
                        className={`!p-1 !border-[#d4c9c9cc] !bg-[#f1f5f9] !rounded-sm ${currentPage === 1 ? ' !border-[#2b2b2b99] !bg-[#fff]' : '!border-[#044093]'}`}
                        onClick={() => {
                            if (currentPage > 1) {
                                const newPage = currentPage - 1;
                                setCurrentPage(newPage);
                                router.push(`/diarydetails/${uid}/${newPage}`);
                            }
                        }}
                        disabled={currentPage === 1}
                    >
                        <IconCaretLeftFilled
                            color={currentPage === 1 ? '#2b2b2b99' : '#044093'}
                            className={`${currentPage === 1 ? 'cursor-not-allowed' : 'cursor-pointer'} h-5 w-fit 2xl:h-8`}
                        />
                    </Button>
                    <Button
                        variant='default'
                        className={`!p-1 !border-[#d4c9c9cc] !bg-[#f1f5f9] !rounded-sm ${currentPage === totalPages ? ' !border-[#2b2b2b99] !bg-[#fff]' : '!border-[#044093]'}`}
                        onClick={() => {
                            if (currentPage < totalPages) {
                                const newPage = currentPage + 1;
                                setCurrentPage(newPage);
                                router.push(`/diarydetails/${uid}/${newPage}`);
                            }
                        }}
                        disabled={currentPage === totalPages}
                    >
                        <IconCaretRightFilled
                            color={currentPage === totalPages ? '#2b2b2b99' : '#044093'}
                            className={`${currentPage === totalPages ? 'cursor-not-allowed' : 'cursor-pointer'} h-5 w-fit 2xl:h-8`}
                        />
                    </Button>
                </div>
                {
                    isLoadingEffect &&
                    <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                        <Loadingoverlay visible={true} overlayBg='' />
                    </div>
                }
            </div>
        </>
    );
}

export default Diarycontent;
