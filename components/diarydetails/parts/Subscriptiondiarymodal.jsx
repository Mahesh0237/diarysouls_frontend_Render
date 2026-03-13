'use client'
import Diariesapi from "@/components/api/Diariesapi";
import Errorpanel from "@/components/shared/Errorpanel";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import { Button, Card, Loadingoverlay } from "@nayeshdaggula/tailify";
import Image from "next/image";
import React, { useState } from "react";
import { toast } from "react-toastify";
import logo from "@/public/assets/logo.svg";

const razorpay_key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

function Subscriptiondiarymodal({
    closeSubscribeModal,
    diarydetails,
    setDiaryAccessDenied,
    refreshDiaryData,
    diaryuid,
    user_uid
}) {
    const userInfo = useUserDetails(state => state.user_info);
    const access_token = useUserDetails(state => state.access_token);
    const [subscribeDiaryLoading, setIsSubscribeDiaryLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('')
    // const handleDiarySubscribe = () => {
    //     Diariesapi.post('subscribediary', {
    //         diaryuid: diaryuid,
    //         useruid: user_uid,
    //     }, {
    //         headers: {
    //             "Content-Type": "application/json",
    //             "Authorization": `Bearer ${access_token}`,
    //         }
    //     })
    //         .then((res) => {
    //             const data = res.data;
    //             if (data.status === 'error') {
    //                 const finalresponse = {
    //                     status: 'error',
    //                     message: data.message
    //                 }
    //                 setErrorMessage(finalresponse);
    //                 setIsSubscribeDiaryLoading(false);
    //                 return false;
    //             }
    //             setIsSubscribeDiaryLoading(false);
    //             toast.success(data.message, {
    //                 position: "top-right",
    //                 autoClose: 3000,
    //             });
    //             refreshDiaryData()
    //             setDiaryAccessDenied(null);
    //             closeSubscribeModal();
    //             return false;
    //         })
    //         .catch((error) => {
    //             console.log(error)
    //             let finalresponse;
    //             if (error.response !== undefined) {
    //                 finalresponse = {
    //                     'message': error.message,
    //                     'server_res': error.response.data
    //                 };
    //             } else {
    //                 finalresponse = {
    //                     'message': error.message,
    //                     'server_res': null
    //                 };
    //             }
    //             setErrorMessage(finalresponse);
    //             setIsSubscribeDiaryLoading(false);
    //             return false;
    //         })
    // }

    // ========================= Payment Start ========================= //

    function loadScript(src) {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }

    const handleDiarySubscribe = async () => {

        try {
            setIsSubscribeDiaryLoading(true);

            const orderRes = await Diariesapi.post('createorder', {
                user_id: userInfo?.user_id || null,
                totalAmount: diarydetails?.subscription_amount,
                diary_id: diarydetails?.id
            });

            if (orderRes?.data?.status === 'error') {
                setErrorMessage(orderRes?.data);
                setIsSubscribeDiaryLoading(false);
                return false;
            }
            closeSubscribeModal()

            const razorpayLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
            if (!razorpayLoaded) throw new Error('Razorpay SDK failed to load.');

            const options = {
                key: razorpay_key,
                amount: diarydetails.subscription_amount * 100,
                currency: 'INR',
                name: 'Diary Souls',
                description: 'Subscription diary',
                order_id: orderRes.data.orderId, // If you return this from backend
                modal: {
                    ondismiss: function () {
                        alert('Payment was cancelled.');
                        setDiaryAccessDenied(null);
                        refreshDiaryData();
                    }

                },
                handler: async function (response) {

                    // Cancel guard
                    if (!response?.razorpay_payment_id) {
                        console.log("Payment ID missing — possibly cancelled.");
                        return;
                    }

                    // Only proceed if payment_id is present
                    const verifyRes = await Diariesapi.post('paymentverification', {
                        user_id: userInfo?.user_id || null,
                        totalAmount: diarydetails?.subscription_amount,
                        diary_id: diarydetails?.id,
                        paymentdata: {
                            amount: diarydetails.subscription_amount * 100,
                            razorpay_order_id: response.razorpay_order_id,
                        },
                        response,
                    });

                    if (verifyRes?.data?.status === 'success') {
                        toast.success("payment has been completed successfully")
                        setDiaryAccessDenied(null)
                        refreshDiaryData();
                    } else {
                        throw new Error(verifyRes?.data?.message);
                    }
                },
                prefill: {
                    name: userInfo?.name || 'User',
                    email: userInfo?.email || '',
                    contact: userInfo?.phone_number
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (err) {
            setErrorMessage(err.message || 'Something went wrong');
        } finally {
            setIsSubscribeDiaryLoading(false);
        }
    };

    // ========================= Payment End =========================== //

    return (
        <>
            <Card className="relative !p-2 !m-0 !border-0" withBorder>
                <Card.Section className="!border-0">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="basis-[50%] flex flex-row items-center justify-center w-full">
                            <div className="h-[200px] md:h-[150px] w-[100%] ">
                                <Image
                                    src={diarydetails?.featured_image_url || null}
                                    alt="movie poster"
                                    width={100}
                                    height={100}
                                    className="h-[100%] w-[100%] object-cover"
                                />
                            </div>
                        </div>
                        <div className="basis-[50%]">
                            <div className=" flex flex-col gap-1 w-full">
                                <div className="flex flex-row items-center mt-2 gap-4 w-full">
                                    <p className="text-[13px] basis-[40%]">
                                        Diary Ref Id
                                    </p>
                                    <p className="text-[14px] font-bold break-words basis-[60%]">
                                        {diarydetails?.diary_uid}
                                    </p>
                                </div>
                                <div className="flex flex-row items-center mt-2 gap-4 w-full">
                                    <p className="text-[13px] basis-[40%]">
                                        Diary Name
                                    </p>
                                    <p className="text-[14px] font-bold break-words basis-[60%]">
                                        {diarydetails?.name}
                                    </p>
                                </div>
                                <div className="flex flex-row items-center mt-2 gap-4 w-full">
                                    <p className="text-[13px] basis-[40%]">
                                        Total Amount
                                    </p>
                                    <p className="text-[16px] font-bold break-words basis-[60%]">
                                        ₹ {parseInt(diarydetails?.subscription_amount).toFixed(2)}/Month
                                    </p>
                                </div>
                                <div className="flex flex-row justify-end gap-2 items-center mt-5">
                                    <Button
                                        className=" !bg-[#000] text-[12px] rounded-sm py-2 px-4"
                                        onClick={closeSubscribeModal}
                                    >
                                        Close
                                    </Button>
                                    <Button
                                        onClick={handleDiarySubscribe}
                                        className="!bg-[#e50914] text-[12px] rounded-sm py-2 px-4 "
                                    >
                                        Buy Now
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card.Section>
                {
                    subscribeDiaryLoading &&
                    <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                        <Loadingoverlay visible={subscribeDiaryLoading} overlayBg='' />
                    </div>
                }
                {errorMessage && <Errorpanel errorMessages={errorMessage} />}
            </Card>
        </>
    );
}

export default Subscriptiondiarymodal;