"use client";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import Withdrawmodal from "./Withdrawmodal";
import Userapi from "@/components/api/Userapi";
import Errorpanel from "@/components/shared/Errorpanel";
import TableLoadingEffect from "@/components/shared/Tableloadingeffect";
import { Button, Modal, Pagination } from "@nayeshdaggula/tailify";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import Diariesapi from "@/components/api/Diariesapi";

function WalletWrapper({ user_uid }) {
  const userInfo = useUserDetails((state) => state.user_info);
  const access_token = useUserDetails((state) => state.access_token);
  const user_id = userInfo?.user_id || null;

  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessages] = useState("");

  const [availableAmount, setAvailableAmount] = useState(0);
  const getAvailableAmount = (user_id) => {
    setIsLoadingEffect(true);
    Userapi.get("getuseramount", {
      params: {
        user_id: user_id,
      },
    })
      .then((res) => {
        let data = res.data;
        if (data.status === "error") {
          let finalresponse = {
            status: "error",
            message: data.message,
          };
          setIsLoadingEffect(false);
          setErrorMessages(finalresponse);
          return false;
        }
        setAvailableAmount(data?.amount || 0);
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
        setErrorMessages(finalresponse);
        return false;
      });
  };

  const [withdrawModal, setWithdrawModal] = useState(false);
  const openWithdrawModal = () => {
    setWithdrawModal(true);
  };
  const closeWithdrawModal = () => {
    setWithdrawModal(false);
  };

  const [withdrawPage, setWithdrawPage] = useState(1);
  const [withdrawLimit, setWithdrawLimit] = useState(10);
  const [withdrawTotalpages, setWithdrawTotalpages] = useState(1);

  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const getWithdrawHistory = (newpage, newlimit) => {
    setIsLoadingEffect(true);
    Userapi.get("getwithdrawalhistory", {
      params: {
        user_id: user_id,
        page: newpage,
        limit: newlimit,
      },
    })
      .then((res) => {
        let data = res.data;
        if (data.status === "error") {
          let finalresponse = {
            status: "error",
            message: data.message,
          };
          setIsLoadingEffect(false);
          setErrorMessages(finalresponse);
          return false;
        }
        setWithdrawTotalpages(data?.total_pages);
        setWithdrawHistory(data?.allWithdrawalHistory || []);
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
        setErrorMessages(finalresponse);
        return false;
      });
  };

  const refreshWithdrwalHistory = () => {
    getWithdrawHistory(withdrawPage, withdrawLimit);
  };

  const refreshAvailableAmount = () => {
    getAvailableAmount(user_id);
  };

  const onpagewithdrawCoinschnage = (page) => {
    setWithdrawPage(page);
    getWithdrawHistory(page, withdrawLimit);
  };

  const [subscriptionDiaries, setSubscriptionDiaries] = useState([]);
  const [SubscriptionPage, setSubscriptionPage] = useState(1);
  const [totalSubscriptionPages, setTotalSubscriptionPages] = useState(1);

  const onSubscriptionDiariesPageChange = (page) => {
    setSubscriptionPage(page);
    getSubscriptionDiaries(user_id, page);
  };


  const getSubscriptionDiaries = (user_id, newPage) => {
    setIsLoadingEffect(true);
    Diariesapi.get("getearningsubscription", {
      params: {
        user_id: user_id,
        page: newPage,
      },
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${access_token}`,
      },
    })
      .then((res) => {
        const data = res.data;
        if (data.status === "error") {
          const finalResponse = {
            message: data.message,
            server_res: data,
          };
          setErrorMessages(finalResponse);
          setIsLoadingEffect(false);
          return false;
        }
        setErrorMessages("");
        setTotalSubscriptionPages(data?.totalpages || 1);
        setSubscriptionDiaries(data?.earningAmount || []);
        setIsLoadingEffect(false);
        return false;
      })
      .catch((error) => {
        let finalresponse;
        if (error.response !== undefined) {
          finalresponse = {
            message: error.message,
            server_res: error.response.data,
          };
        } else {
          finalresponse = {
            message: error.message,
            server_res: null,
          };
        }
        setErrorMessages(finalresponse);
        setIsLoadingEffect(false);
        return false;
      });
  };

  useEffect(() => {
    if (user_id) {
      getAvailableAmount(user_id)
      getWithdrawHistory(withdrawPage, withdrawLimit)
      getSubscriptionDiaries(user_id, SubscriptionPage)
    }
  }, [user_id]);


  return (
    <>
      <div className="w-full py-[2vw] font-bold h-fit overflow-y-auto">
        <div className="flex flex-row justify-between items-center">
          <p className="text-[20px] 3xl:text-[22px] font-semibold text-[#0348AD]">
            Wallet Amount : ₹ {availableAmount?.toFixed(2)}
          </p>
          <Button
            onClick={openWithdrawModal}
            className="bg-[#044093] md:font-semibold font-normal text-sm 2xl:text-[24px] px-6"
          >
            Withdrawal
          </Button>
        </div>

        <div className='shadow-[0px_0px_3px_rgba(0,0,0,0.1)] bg-white rounded-[5px] p-2 mt-2'>
          <div className="w-full relative overflow-x-auto rounded-[4px]">
            <table className="w-full text-left border-collapse">
              <thead className="truncate border-b-[0.6px] border-b-[#979797]/40 ">
                <tr>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]'>
                      Bank Account No
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Ref Id
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Received Amount
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Bank Name
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2 sticky_column_last">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Created Date
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2 sticky_column_last">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Status
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2 sticky_column_last">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Receipt
                    </p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {
                  isLoadingEffect === false ?
                    withdrawHistory.length > 0 ?
                      withdrawHistory.map((ele, index) => (
                        <tr key={index} className={`truncate ${index !== withdrawHistory.length - 1 ? 'border-b-[0.6px] border-b-[#979797]/40' : ''}`}>
                          <td className="px-4 py-2">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.uuid || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              ₹ {ele?.amount?.toFixed(2) || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.user_bank_name}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.user_bank_account_number || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {dayjs(ele.createdAt).format("DD MMM YYYY") || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className={`text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px] ${ele?.status === "Completed" ? "text-green-600" : ele?.status === "Cancelled" ? "text-red-600" : "text-yellow-500"}`}>
                              {ele?.status || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className={`text-[#0348AD] text-[11px] 3xl:text-[13px] font-semibold leading-[18px] cursor-pointer`} onClick={() => window.open(ele?.receipt_url, '_blank')}>
                              {ele?.receipt_url !== null ? "📄 Download Receipt" : "---"}
                            </p>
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
            <div className="flex justify-end items-end py-4 px-3">
              <Pagination
                totalpages={withdrawTotalpages}
                value={withdrawPage}
                onChange={onpagewithdrawCoinschnage}
                color="#044093"
              />
            </div>
          </div>
        </div>

        <div className="w-full py-[2vw] font-bold h-fit overflow-y-auto">
          <p className="text-[20px] 3xl:text-[22px] font-semibold text-[#0348AD]">
            Earning Amount
          </p>
          <div className="shadow-[0px_0px_3px_rgba(0,0,0,0.1)] bg-white rounded-[5px] p-2 mt-2">
            <div className="w-full relative overflow-x-auto rounded-[4px]">
              <table className="w-full text-left border-collapse">
                <thead className="truncate border-b-[0.6px] border-b-[#979797]/40">
                  <tr>
                    <th scope="col" className="px-4 py-2">
                      <p className="text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]">
                        Diary UID
                      </p>
                    </th>
                    <th scope="col" className="px-4 py-2">
                      <p className="text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]">
                        Diary Name
                      </p>
                    </th>
                    <th scope="col" className="px-4 py-2">
                      <p className="text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]">
                        Subscribed User
                      </p>
                    </th>
                    <th scope="col" className="px-4 py-2">
                      <p className="text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]">
                        Amount
                      </p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoadingEffect ? (
                    <TableLoadingEffect colspan={4} tr={4} />
                  ) : subscriptionDiaries.length > 0 ? (
                    subscriptionDiaries.map((subscription, index) => (
                      <tr
                        key={index}
                        className={`truncate ${index !== subscriptionDiaries.length - 1 ? 'border-b-[0.6px] border-b-[#979797]/40' : ''}`}
                      >
                        <td className="px-4 py-2">
                          <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                            {subscription?.diary?.uuid || "N/A"}
                          </p>
                        </td>
                        <td className="px-4 py-2">
                          <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                            {subscription?.diary?.name || "N/A"}
                          </p>
                        </td>
                        <td className="px-4 py-2 truncate">
                          <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                            {subscription?.user_details?.name || "N/A"}
                          </p>
                        </td>
                        <td className="px-4 py-2 truncate">
                          <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                            ₹ {subscription?.amount?.toFixed(2) || 0.00}
                          </p>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center py-4">
                        <p className="text-[#4A4D53CC] text-[14px] not-italic font-[400] leading-[18px]">
                          No data found
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div className="mt-[15px] w-full flex justify-end">
                <Pagination
                  color="#044093"
                  totalpages={totalSubscriptionPages}
                  value={SubscriptionPage}
                  onChange={onSubscriptionDiariesPageChange}
                  activePageClass="bg-[#E72D65] text-white"
                />
              </div>
            </div>
          </div>
        </div>

        <Modal
          open={withdrawModal}
          onClose={closeWithdrawModal}
          withCloseButton={false}
          containerClassName="relative z-[9999] overflow-y-auto max-h-[80vh] !max-w-[300px] xxm:!max-w-[350px] xs:!max-w-[390px] md:!max-w-[440px] 3xl:!max-w-[640px]"
        >
          {withdrawModal && (
            <Withdrawmodal
              closeWithdrawModal={closeWithdrawModal}
              refreshWithdrwalHistory={refreshWithdrwalHistory}
              availableAmount={availableAmount}
              refreshAvailableAmount={refreshAvailableAmount}
            />
          )}
        </Modal>
      </div>
      {errorMessage && <Errorpanel errorMessages={errorMessage} />}
    </>
  );
}

export default WalletWrapper;
