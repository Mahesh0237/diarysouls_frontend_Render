"use client";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import Errorpanel from "@/components/shared/Errorpanel";
import Adminwalletapi from "@/components/api/Adminwalletapi";
import Tableloadingeffect from "@/components/shared/Tableloadingeffect";
import { Pagination } from "@nayeshdaggula/tailify";
import { useEmployeDetails } from "@/components/zustand/useEmployeDetails";
import { useRouter } from "next/navigation";

function Paymenthistorywrapper() {
  const permissions = useEmployeDetails((state) => state.permissions);
  const access_token = useEmployeDetails((state) => state.access_token);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalpages, setTotalpages] = useState(1);
  const router = useRouter();

  const [paymentHistoryData, setPaymentHistoryData] = useState([]);
  const getPaymentHistoryData = async (page) => {
    setIsLoadingEffect(true);
    Adminwalletapi.get('/getallpaymenthistory', {
      params: {
        page: page,
        limit: 10,
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${access_token}`
      }
    })
      .then((response) => {
        let data = response.data;
        if (data.status === 'error') {
          let finalresponse = {
            'message': data.message,
            'server_res': data
          }
          setErrorMessage(finalresponse);
          setIsLoadingEffect(false);
          return false;
        }
        setPaymentHistoryData(data?.allPaymentHistory || []);
        setTotalpages(data?.total_pages);
        setIsLoadingEffect(false);
        return false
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

  const onpagechange = (value) => {
    setPage(value);
    getPaymentHistoryData(value);
  }

  useEffect(() => {
    getPaymentHistoryData(page);
  }, []);

  useEffect(() => {
    if (!permissions || !Array.isArray(permissions?.main_page)) return;

    if (!permissions?.main_page?.includes("payment_page")) {
      router.push('/admin/dashboard');
    }
  }, [permissions]);

  return (
    <>
      <div className="flex max-sm:flex-wrap justify-between pb-2 mb-2 border-t-0 border-r-0 border-b-[0.6px] border-l-0 border-[#979797]/30">
        <div className="pl-1 max-sm:text-center max-sm:w-full max-sm:mb-[10px]">
          <h1 className="text-xl md:text-lg font-semibold max-sm:text-center">Subscription Payment History</h1>
        </div>
      </div>

      <div className="w-full relative overflow-hidden rounded-[4px] border-[0.6px] border-[#979797]/40">
        <table className="w-full text-left border-collapse">
          <thead className="border-b-[0.6px] border-b-[#979797]/40 bg-[#F3F3F3]">
            <tr>
              <th className="w-[4%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">S.No</th>
              <th className="w-[12.5%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Name</th>
              <th className="w-[12.5%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Diary Name</th>
              <th className="w-[8%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Amount</th>
              <th className="w-[13%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Payment Method</th>
              <th className="w-[16%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Razorpay Order ID</th>
              <th className="w-[16%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Razorpay Payment ID</th>
              <th className="w-[10%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Created Date</th>
              <th className="w-[7%] px-2 py-3 text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoadingEffect === false ? (
              paymentHistoryData?.length > 0 ? (
                paymentHistoryData?.map((ele, index) => (
                  <tr key={index} className="border-b-[0.6px] border-b-[#979797]/40">
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words cursor-pointer">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{ele?.user_details?.name}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{ele?.diary_name}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{ele?.currency_symbol} {ele?.amount?.toFixed(2)}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] capitalize break-words">{ele?.payment_method}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{ele?.razorpay_order_id}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{ele?.razorpay_payment_id}</td>
                    <td className="px-2 py-3 text-[12px] font-[500] leading-[18px] break-words">{dayjs(ele.createdAt).format("DD MMM YYYY")}</td>
                    <td className={`px-2 py-3 text-[12px] font-[500] leading-[18px] break-words ${ele?.status === "Success" ? "text-green-600" : ele?.status === "Failed" ? "text-red-600" : ele?.status === "Cancelled" ? "text-orange-500" : "text-yellow-500"}`}>
                      {ele?.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center py-4 text-[#4A4D53CC] text-[14px] font-[400] leading-[18px]">
                    No data found
                  </td>
                </tr>
              )
            ) : (
              <Tableloadingeffect colspan={9} tr={10} />
            )}
          </tbody>
        </table>

        <div className="flex justify-end items-end py-4 px-3">
          <Pagination
            totalpages={totalpages}
            value={page}
            onChange={onpagechange}
            color="#044093"
          />
        </div>
      </div>
      {errorMessage !== "" && <Errorpanel errorMessages={errorMessage} />}
    </>
  );
}

export default Paymenthistorywrapper;
