"use client";
import Diariesapi from "@/components/api/Diariesapi";
import Errorpanel from "@/components/shared/Errorpanel";
import TableLoadingEffect from "@/components/shared/Tableloadingeffect";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import { Pagination } from "@nayeshdaggula/tailify";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";

function Subscribeduserswrapper({ user_uid }) {
  const userInfo = useUserDetails((state) => state.user_info);
  const access_token = useUserDetails((state) => state.access_token);
  const user_id = userInfo?.user_id || null;
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [subscriptionDiaries, setSubscriptionDiaries] = useState([]);
  const [page, setPage] = useState(1);
  const [totalpages, setTotalpages] = useState(1);

  const onpagechange = (page) => {
    setPage(page);
    getSubscriptionDiaries(page);
  };

  const getSubscriptionDiaries = (newPage) => {
    setIsLoadingEffect(true);
    Diariesapi.get("getsubscriptiondiariesmembers", {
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
          setErrorMessage(finalResponse);
          setIsLoadingEffect(false);
          return false;
        }
        setErrorMessage("");
        setTotalpages(data?.totalpages || 1);
        setSubscriptionDiaries(data?.subscriptions || []);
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
        setErrorMessage(finalresponse);
        setIsLoadingEffect(false);
        return false;
      });
  };

  useEffect(() => {
    if (user_id) {
      getSubscriptionDiaries(1);
    }
  }, [user_id]);

  return (
    <>
      <div className="w-full py-[2vw] font-bold h-fit overflow-y-auto">
        <p className="text-[20px] 3xl:text-[22px] font-semibold text-[#0348AD]">
          Subscribed users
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
                      Status
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className="text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]">
                      Expiry Date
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
                          {subscription?.diarydetails?.diary_uid || "N/A"}
                        </p>
                      </td>
                      <td className="px-4 py-2">
                        <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                          {subscription?.diarydetails?.name || "N/A"}
                        </p>
                      </td>
                      <td className="px-4 py-2 truncate">
                        <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                          {subscription?.userdetails?.name || "N/A"}
                        </p>
                      </td>
                      <td className="px-4 py-2 truncate">
                        <div
                          className={`flex justify-center items-center gap-1.5 px-5 py-1 rounded-2xl ${subscription.status === "Expired"
                            ? "bg-[#fdecec]"
                            : subscription.status === "Active"
                              ? "bg-[#ecfdf3]"
                              : ``
                            } w-fit`}
                        >
                          <svg
                            width={9}
                            height={8}
                            viewBox="0 0 9 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="4.5"
                              cy="4"
                              r="3"
                              fill={
                                subscription.status === "Expired"
                                  ? `#EC0606`
                                  : subscription.status === "Active"
                                    ? `#14BA6D`
                                    : ``
                              }
                            />
                          </svg>
                          <p
                            className={`text-xs font-medium ${subscription.status === "Expired"
                              ? "text-[#ec0606]"
                              : subscription.status === "Active"
                                ? "text-[#037847]"
                                : ``
                              }`}
                          >
                            {subscription.status || "N/A"}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-2 truncate">
                        <p className="text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]">
                          {dayjs(subscription?.expiry_date).format("DD MMM YYYY")}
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
          </div>
        </div>
        <div className="mt-[15px] w-full flex justify-end">
          <Pagination
            color="#044093"
            totalpages={totalpages}
            value={page}
            onChange={onpagechange}
            activePageClass="bg-[#E72D65] text-white"
          />
        </div>
      </div>
      {errorMessage && <Errorpanel errorMessages={errorMessage} />}
    </>
  );
}

export default Subscribeduserswrapper;