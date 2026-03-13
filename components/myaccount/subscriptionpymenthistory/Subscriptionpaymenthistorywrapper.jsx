"use client";
import React, { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import Errorpanel from "@/components/shared/Errorpanel";
import TableLoadingEffect from "@/components/shared/Tableloadingeffect";
import { Pagination } from "@nayeshdaggula/tailify";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import Diariesapi from "@/components/api/Diariesapi";
import Userdashboardapi from "@/components/api/Userdashboardapi";
import { toast } from "react-toastify";

const razorpay_key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

function Subscriptionpaymenthistorywrapper({ user_uid }) {
    const userInfo = useUserDetails((state) => state.user_info);

    const [isLoadingEffect, setIsLoadingEffect] = useState(false);
    const [errorMessage, setErrorMeaaage] = useState("");

    const [orderHistory, setOrderHistory] = useState([]);
    const [orderPage, setOrderPage] = useState(1);
    const [orderTotalpages, setOrderTotalpages] = useState(1);

    const onPageOrderChange = (page) => {
        setOrderPage(page);
        getTransactionHistory(page);
    };

    const getTransactionHistory = (page) => {
        setIsLoadingEffect(true);
        Userdashboardapi.get("gettransactionhistory", {
            params: {
                useruid: user_uid,
                page: page,
            },
        })
            .then((res) => {
                let data = res?.data;
                if (data?.status === "error") {
                    let finalresponse = {
                        status: "error",
                        message: data.message,
                    };
                    setIsLoadingEffect(false);
                    setErrorMeaaage(finalresponse);
                    return false;
                }
                setOrderTotalpages(data?.total_pages);
                setOrderHistory(data?.order_history);
                setIsLoadingEffect(false);
                return false;
            })
            .catch((error) => {
                console.log(error);
                let finalresponse = {
                    status: "error",
                    message: error.message,
                };
                setIsLoadingEffect(false);
                setErrorMeaaage(finalresponse);
                return false;
            });
    };

    const refresTransactionHistory = useCallback(() => {
        getTransactionHistory({ page: orderPage });
    }, [orderPage]);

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
                        refresTransactionHistory();
                    } else {
                        throw new Error(verifyRes?.data?.message);
                    }
                },
                prefill: {
                    name: userInfo.name || 'User',
                    email: userInfo.email || '',
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (err) {
            setErrorMeaaage(err.message || 'Something went wrong');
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
                    setErrorMeaaage(finalresponse);
                    return false;
                }
                toast.success("Payment has been cancelled successfully")
                setIsLoadingEffect(false);
                refresTransactionHistory();
                return false;
            })
            .catch((error) => {
                console.log(error);
                let finalresponse = {
                    status: "error",
                    message: error.message,
                };
                setIsLoadingEffect(false);
                setErrorMeaaage(finalresponse);
                return false;
            });
    };

    useEffect(() => {
        getTransactionHistory(orderPage)
    }, [orderPage])

    return (
        <>
            <div className="w-full py-[2vw] font-bold h-fit overflow-y-auto">
                <div className="flex flex-row justify-between items-center">
                    <p className="text-[20px] 3xl:text-[22px] font-semibold text-[#0348AD]">
                        Subscription Payment History
                    </p>
                </div>

                <div className='shadow-[0px_0px_3px_rgba(0,0,0,0.1)] bg-white rounded-[5px] p-2 mt-2'>
                    <div className="w-full relative overflow-x-auto rounded-[4px]">
                        <table className="w-full text-left border-collapse">
                            <thead className="truncate border-b-[0.6px] border-b-[#979797]/40 ">
                                <tr>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]'>
                                            Date
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Order ID
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Diary UID
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Diary Name
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Payment Method
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Amount
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2 sticky_column_last">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Status
                                        </p>
                                    </th>
                                    <th scope="col" className="px-4 py-2 sticky_column_last">
                                        <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                                            Action
                                        </p>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    isLoadingEffect === false ?
                                        orderHistory.length > 0 ?
                                            orderHistory.map((ele, index) => (
                                                <tr key={index} className={`truncate ${index !== orderHistory.length - 1 ? 'border-b-[0.6px] border-b-[#979797]/40' : ''}`}>
                                                    <td className="px-4 py-2">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            {dayjs(ele?.createdAt).format("DD-MM-YYYY")}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            {ele?.razorpay_order_id}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            {ele?.diary_uid || "---"}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            {ele?.diary_name || "---"}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            {ele?.payment_method}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                                                            ₹ {parseInt(ele?.amount || 0).toFixed(2)}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        <p className={`text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px] ${ele?.status === "Success" ? "text-green-600" : ele?.status === "Cancelled" ? "text-red-600" : "text-yellow-500"}`}>
                                                            {ele?.status || 'N/A'}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-2 truncate">
                                                        {
                                                            ele.status === "Pending" ?
                                                                <div className="flex gap-2 justify-center items-center">
                                                                    <button
                                                                        onClick={() => handlePayOrder(ele?.razorpay_order_id, ele?.amount, ele.diary_id)}
                                                                        className="cursor-pointer px-2 py-1 w-20 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                                    >
                                                                        Pay
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleCancelOrder(ele?.razorpay_order_id)}
                                                                        className="cursor-pointer px-2 py-1 w-20 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm rounded 3xl:text-[20px]"
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                </div>
                                                                :
                                                                <p>----</p>
                                                        }
                                                    </td>
                                                </tr>
                                            ))
                                            :
                                            <tr>
                                                <td colSpan={7} className='text-center py-4'>
                                                    <p className='text-[#4A4D53CC] text-[14px] not-italic font-[400] leading-[18px]'>
                                                        No data found
                                                    </p>
                                                </td>
                                            </tr>
                                        :
                                        <TableLoadingEffect colspan={7} tr={5} />
                                }
                            </tbody>
                        </table>
                        <div className=" flex justify-end items-end py-4 px-3">
                            <Pagination
                                color="#044093"
                                totalpages={orderTotalpages}
                                value={orderPage}
                                onChange={onPageOrderChange}
                                activePageClass="bg-[#E72D65] text-white"
                            />
                        </div>
                    </div>
                </div>
            </div>
            {errorMessage && <Errorpanel errorMessages={errorMessage} />}
        </>
    );
}

export default Subscriptionpaymenthistorywrapper;
