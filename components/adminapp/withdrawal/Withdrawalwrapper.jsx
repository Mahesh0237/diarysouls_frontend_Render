"use client";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import Errorpanel from "@/components/shared/Errorpanel";
import Withdrawalapi from "@/components/api/Withdrawalapi";
import CancelwithdrawalModal from "./CancelwithdrawalModal";
import Withdrawalviewwrapper from "./Withdrawalviewwrapper";
import Tableloadingeffect from "@/components/shared/Tableloadingeffect";
import { toast } from "react-toastify";
import { IconCancel, IconEye } from "@tabler/icons-react";
import { Drawer, Pagination } from "@nayeshdaggula/tailify";
import { useEmployeDetails } from "@/components/zustand/useEmployeDetails";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Withdrawalwrapper() {
  const access_token = useEmployeDetails((state) => state.access_token);
  const permissions = useEmployeDetails((state) => state.permissions);
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [page, setPage] = useState(1);
  const [totalpages, setTotalpages] = useState(1);
  const [errorMessage, setErrorMessage] = useState('');

  const searchParams = useSearchParams();
  const router = useRouter()
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams.toString());

  let withdrawal_uid = null;
  if (searchParams.has('withdrawal_uid')) {
    withdrawal_uid = searchParams.get('withdrawal_uid');
  }

  const [withdrawalsData, setWithdrawalsData] = useState([]);
  const getWithdrawalsData = async (page) => {
    setIsLoadingEffect(true);
    Withdrawalapi.get('/getallwithdrawals', {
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
        setWithdrawalsData(data?.allWithdrawalHistory || []);
        setTotalpages(data.total_pages);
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
    getWithdrawalsData(value);
  }

  useEffect(() => {
    getWithdrawalsData(page);
  }, []);

  const [withdrawalView, setWithdrawalView] = useState(false);
  const [withdrawalUId, setWithdrawalUId] = useState('');
  const openWithdrawalView = (uuid) => {
    setWithdrawalView(true);
    setWithdrawalUId(uuid);
    params.set('withdrawal_uid', uuid);
    router.push(`${pathname}?${params.toString()}`);
  }

  const closeWithdrawalView = () => {
    setWithdrawalView(false);
    setWithdrawalUId('');
    params.delete('withdrawal_uid');
    router.push(`${pathname}?${params.toString()}`);
  }

  const refreshwithdrawalsData = () => {
    getWithdrawalsData(page);
  }

  const [cancelWithdrawalModal, setCancelWithdrawalModal] = useState(false);
  const openCancelWithdrawalModal = (uid) => {
    setCancelWithdrawalModal(true);
    setWithdrawalUId(uid)
  }

  const closeCancelWithdrawalModal = () => {
    setCancelWithdrawalModal(false);
    setWithdrawalUId('');
  }

  const [cancelReason, setCancelReason] = useState('')
  const [cancelReasonError, setCancelReasonError] = useState('')
  const updateCacelReason = (e) => {
    setCancelReason(e.target.value)
    setCancelReasonError('')
  }

  const handleCancelWithdrawal = async () => {
    if (cancelReason === '') {
      setCancelReasonError('Please enter reason')
      return false
    }
    setCancelWithdrawalModal(false);
    Withdrawalapi.post('/cancelwithdrawalrequest', {
      withdrawalUId: withdrawalUId,
      cancelReason: cancelReason
    }, {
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
        toast.success(data.message, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        refreshwithdrawalsData();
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
        return false;
      })
  }

  useEffect(() => {
    if (withdrawal_uid) {
      openWithdrawalView(withdrawal_uid)
    }
  }, [withdrawal_uid])

  useEffect(() => {
    if (!permissions || !Array.isArray(permissions?.main_page)) return;

    if (!permissions?.main_page?.includes("withdrawal_page")) {
      router.push('/admin/dashboard');
    }
  }, [permissions]);


  return (
    <>
      <div className="flex max-sm:flex-wrap justify-between pb-2 mb-2 border-t-0 border-r-0 border-b-[0.6px] border-l-0 border-[#979797]/30">
        <div className="pl-1 max-sm:text-center max-sm:w-full max-sm:mb-[10px]">
          <h1 className="text-xl md:text-lg font-semibold max-sm:text-center">Withdrawal Requests</h1>
        </div>
      </div>

      <div className="w-full relative overflow-hidden rounded-[4px] border-[0.6px] border-[#979797]/40">
        <table className="w-full text-left border-collapse">
          <thead className="truncate border-b-[0.6px] border-b-[#979797]/40 bg-[#F3F3F3]">
            <tr>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Ref ID</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Name</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Email</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Phone</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Amount</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Created Date</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Status</p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className="text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]">Actions</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoadingEffect === false ? (
              withdrawalsData?.length > 0 ? (
                withdrawalsData?.map((ele, index) => (
                  <tr key={index} className="truncate border-b-[0.6px] border-b-[#979797]/40">
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]" onClick={() => openWithdrawalView(ele.uuid)}>{ele.uuid}</p>
                    </td>
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]">{ele.user_details?.name}</p>
                    </td>
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]">{ele.user_details?.email}</p>
                    </td>
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]">+{ele.user_details?.phone_code} {ele.user_details?.phone}</p>
                    </td>
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]">₹ {ele?.amount?.toFixed(2)}</p>
                    </td>
                    <td className="px-4 py-3 truncate">
                      <p className="text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]">{dayjs(ele.createdAt).format("DD MMM YYYY")}</p>
                    </td>
                    <td className="truncate px-4 py-3 whitespace-nowrap">
                      <p className={`text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px] ${ele?.status === "Completed" ? "text-green-600" : ele?.status === "Cancelled" ? "text-red-600" : "text-yellow-500"}`}>{ele?.status}</p>
                    </td>
                    <td className="text-center">
                      <div className="flex flex-row items-center gap-1">
                        {permissions?.withdrawal_page?.includes("view_withdrawal") && (
                          <div onClick={() => openWithdrawalView(ele.uuid)} className="cursor-pointer">
                            <IconEye />
                          </div>
                        )}
                        {permissions?.withdrawal_page?.includes("cancel_withdrawal") && (
                          ele?.status === 'Pending' &&
                          <div onClick={() => openCancelWithdrawalModal(ele.uuid)} className="cursor-pointer">
                            <IconCancel color="#ff5555" />
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center py-4">
                    <p className="text-[#4A4D53CC] text-[14px] not-italic font-[400] leading-[18px]">No data found</p>
                  </td>
                </tr>
              )
            ) : (
              <Tableloadingeffect colspan={8} tr={10} />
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
        {errorMessage !== "" && <Errorpanel errorMessages={errorMessage} />}
      </div>

      <Drawer
        padding="5%"
        size={'50%'}
        position="right"
        overlayProps={{ backgroundOpacity: 0.2 }}
        bg={"transparent"}
        zIndex={100}
        open={withdrawalView}
        onClose={closeWithdrawalView}
        withCloseButton={false}
      >
        {
          withdrawalView &&
          <Withdrawalviewwrapper
            closeWithdrawalView={closeWithdrawalView}
            withdrawalUId={withdrawalUId}
            refreshwithdrawalsData={refreshwithdrawalsData}
          />
        }
      </Drawer>

      <CancelwithdrawalModal
        title='Cancel Withdrawal'
        message='Are you sure you want to cancel this withdrawal?'
        open={cancelWithdrawalModal}
        onClose={closeCancelWithdrawalModal}
        onConfirm={handleCancelWithdrawal}
        cancelReason={cancelReason}
        updateCacelReason={updateCacelReason}
        cancelReasonError={cancelReasonError}
        setCancelReasonError={setCancelReasonError}
      />
    </>
  );
}

export default Withdrawalwrapper;
