"use client";
import Diariesapi from "@/components/api/Diariesapi";
import Userapi from "@/components/api/Userapi";
import Errorpanel from "@/components/shared/Errorpanel";
import InvitationalModal from "@/components/shared/InvitationalModal";
import TableLoadingEffect from "@/components/shared/Tableloadingeffect";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import { Button, Modal, Pagination } from "@nayeshdaggula/tailify";
import { IconEdit, IconEye } from "@tabler/icons-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Bankdetailsadd from "./Bankdetailsadd";
import BankDetailsUpdate from "./BankDetailsUpdate";

function BankAccountWrapper({ user_uid }) {
  const userInfo = useUserDetails((state) => state.user_info);
  const access_token = useUserDetails((state) => state.access_token);
  const user_id = userInfo?.user_id || null;

  const [bankAddModal, setBankAddModal] = useState(false);
  const closeBankAddModal = () => {
    setBankAddModal(false);
  };
  const openBankAddModal = () => {
    setBankAddModal(true);
  };

  const [editbankmodal, setEditbankmodal] = useState(false);
  const [bankAccountId, setBankAccountId] = useState(null);
  const openEditbankmodal = (bank_id) => {
    setEditbankmodal(true);
    setBankAccountId(bank_id);
  };
  const closeEditbankmodal = () => {
    setEditbankmodal(false);
    setBankAccountId(null);
  };

  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [userBankAccounts, setUserBankAccounts] = useState([]);

  const fetchUserBankAccounts = async () => {
    setIsLoadingEffect(true);
    Userapi.get("/getalluserbankaccounts", {
      params: {
        user_id: user_id,
      },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${access_token}`,
      },
    })
      .then((res) => {
        setIsLoadingEffect(false);
        let data = res.data;
        if (data.status === "error") {
          let finalResponse = {
            message: data.message,
          };
          setErrorMessage(finalResponse);
        }
        setUserBankAccounts(data?.allbanks_list || []);
      })
      .catch((error) => {
        console.error("Error:", error);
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
    if (user_id) fetchUserBankAccounts();
  }, [user_id]);

  const refreshBankAccounts = () => {
    fetchUserBankAccounts();
  };


  return (
    <>
      <div className="w-full py-[2vw] font-bold h-fit overflow-y-auto">
        <div className="flex flex-row justify-between items-center">
          <p className="text-[20px] 3xl:text-[22px] font-semibold text-[#0348AD]">
            Bank Accounts
          </p>
          <Button
            onClick={openBankAddModal}
            className="bg-[#044093] md:font-semibold font-normal text-sm 2xl:text-[24px] px-6"
          >
            Add Bank Account
          </Button>
        </div>

        <div className='shadow-[0px_0px_3px_rgba(0,0,0,0.1)] bg-white rounded-[5px] p-2 mt-2'>
          <div className="w-full relative overflow-x-auto rounded-[4px]">
            <table className="w-full text-left border-collapse">
              <thead className="truncate border-b-[0.6px] border-b-[#979797]/40 ">
                <tr>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px] 3xl:text-[14px] font-[500] leading-[18px]'>
                      Account Holder Name
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Account Number
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      IFSC Code
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Bank Name
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2 sticky_column_last">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Branch Name
                    </p>
                  </th>
                  <th scope="col" className="px-4 py-2 sticky_column_last">
                    <p className='text-[#999] text-[12px]  3xl:text-[14px] font-[500] leading-[18px]'>
                      Actions
                    </p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {
                  isLoadingEffect === false ?
                    userBankAccounts.length > 0 ?
                      userBankAccounts.map((ele, index) => (
                        <tr key={index} className={`truncate ${index !== userBankAccounts.length - 1 ? 'border-b-[0.6px] border-b-[#979797]/40' : ''}`}>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.account_holder_name || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.account_no || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.ifsc_code || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.bank_name || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <p className='text-[#2B2B2B] text-[11px] 3xl:text-[13px] font-semibold leading-[18px]'>
                              {ele?.branch_name || 'N/A'}
                            </p>
                          </td>
                          <td className="px-4 py-2 truncate">
                            <div
                              onClick={() => openEditbankmodal(ele?.id)}
                              className="cursor-pointer flex text-blue-600 hover:text-blue-800 transition-colors"
                            >
                              <IconEdit className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                          </td>
                        </tr>
                      ))
                      :
                      <tr>
                        <td colSpan={6} className='text-center py-4'>
                          <p className='text-[#4A4D53CC] text-[14px] not-italic font-[400] leading-[18px]'>
                            No data found
                          </p>
                        </td>
                      </tr>
                    :
                    <TableLoadingEffect colspan={6} tr={5} />
                }
              </tbody>
            </table>
          </div>
        </div>

        <Modal
          open={bankAddModal}
          close={closeBankAddModal}
          withCloseButton={false}
          containerClassName='relative z-[9999] overflow-y-auto max-h-[80vh] !w-[300px] xxm:!w-[350px] xs:!w-[390px] md:!w-[700px] lg:!w-[800px]'
        >
          {bankAddModal &&
            <Bankdetailsadd
              closeBankAddModal={closeBankAddModal}
              refreshBankAccounts={refreshBankAccounts}
            />
          }
        </Modal>

        <Modal
          open={editbankmodal}
          onClose={closeEditbankmodal}
          withCloseButton={false}
          containerClassName='!p-0 relative z-[9999] overflow-y-auto max-h-[80vh] !w-[300px] xxm:!w-[350px] xs:!w-[390px] md:!w-[700px] lg:!w-[800px]'
        >
          {
            editbankmodal &&
            <BankDetailsUpdate
              closeEditbankmodal={closeEditbankmodal}
              bankAccountId={bankAccountId}
              refreshBankAccounts={refreshBankAccounts}
            />
          }
        </Modal>
      </div>
      {errorMessage && <Errorpanel errorMessages={errorMessage} />}
    </>
  );
}

export default BankAccountWrapper;
