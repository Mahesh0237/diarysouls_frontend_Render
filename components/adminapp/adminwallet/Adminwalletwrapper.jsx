'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { IconEdit, IconEye, IconPlus, IconSearch, IconTrash } from '@tabler/icons-react'
import { Button, Drawer, Modal, Pagination } from '@nayeshdaggula/tailify'

import Userapi from '@/components/api/Userapi'
import dayjs from 'dayjs'
import Tableloadingeffect from '@/components/shared/Tableloadingeffect'
import Generalapi from '@/components/api/Generalapi'
import Errorpanel from '@/components/shared/Errorpanel'
import { toast } from 'react-toastify'
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails'
import { useRouter } from 'next/navigation'
import Adminwalletapi from '@/components/api/Adminwalletapi'

function Adminwalletwrapper() {
  const access_token = useEmployeDetails(state => state.access_token);
  const permissions = useEmployeDetails(state => state.permissions);
  const router = useRouter();

  const [page, setPage] = useState(1);
  const [isLoadingEffect, setIsLoadingEffect] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [limit, setLimit] = useState('10');

  const [adminWalletTransactionsData, setAdminWalletTransactionsData] = useState([]);
  const [totalpages, setTotalpages] = useState(0);
  const [refreshStatus, setRefreshStatus] = useState(false);

  const [walletAmount, setWalletAmount] = useState(0)
  async function getAdminWalletTransactionsData(newPage = page, newLimit = limit, newSearchQuery = searchQuery) {
    setIsLoadingEffect(true);
    await Adminwalletapi.get('/getadminwallettransactions', {
      params: {
        page: newPage,
        limit: newLimit,
        searchQuery: newSearchQuery,
      },
      headers: {
        "content-type": "application/json",
        "Authorization": `Bearer ${access_token}`,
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
        setAdminWalletTransactionsData(data.walletData);
        setWalletAmount(data.adminWalletAmount)
        setTotalpages(data.totalPages);
        setIsLoadingEffect(false);
      })
      .catch((error) => {
        console.log(error);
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
    getAdminWalletTransactionsData(value, limit, searchQuery);
  }

  const updateSearchQuery = useCallback((e) => {
    setSearchQuery(e.target.value);
    getAdminWalletTransactionsData(page, limit, e.target.value);
  }, [page, limit]);

  const updateLimit = useCallback((data) => {
    let newpage = 1;
    setLimit(data);
    setPage(newpage);
    getAdminWalletTransactionsData(newpage, data, searchQuery);
  }, [page, searchQuery]);

  const refreshUserData = useCallback(() => {
    setIsLoadingEffect(true)
    getAdminWalletTransactionsData(page, limit)
  }, [page, limit, searchQuery])

  const [countryCodes, setCountryCodes] = useState([]);
  async function fetchCountryCodes() {
    setIsLoadingEffect(true);
    await Generalapi.get('getcountries')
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
        setCountryCodes(data.countrydata);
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

  useEffect(() => {
    fetchCountryCodes();
    getAdminWalletTransactionsData();
  }, [])

  useEffect(() => {
    if (!permissions || !Array.isArray(permissions?.main_page)) return;

    if (!permissions?.main_page?.includes("admin_wallet_page")) {
      router.push('/admin/dashboard');
    }
  }, [permissions]);

  return (
    <>
      <div className='flex max-sm:flex-wrap justify-between pb-2 mb-2 border-t-0 border-r-0 border-b-[0.6px] border-l-0 border-[#979797]/30'>
        {/* <div className='flex flex-col'>
          <div className='flex flex-row justify-between '>
            <p className="text-lg 2xl:text-\[20px\] 3xl:text-[22px] 4xl:text-[24px] font-[600] text-[#E50914]">Wallet</p>

          </div>
          <div className="flex items-center justify-between px-[2vw] py-[1vw] rounded bg-gradient-to-r from-[#E50914] to-[#181818]">
            <div className="flex flex-row items-center gap-2">
              <p className="md:text-[16px] sm:text-[12px] text-[10px] 2xl:text-\[20px\] 3xl:text-[22px] 4xl:text-[24px] font-medium text-left text-white/80">Available Balance:</p>
              <p className="md:text-md font-bold text-[12px] md:text-[14px] lg:text-[16px] 2xl:text-[20px] 3xl:text-[22px] 4xl:text-[24px] text-left text-white"> 200  </p>
            </div>
            <div className="flex justify-start items-center gap-4">
              <button
                // onClick={openAddnewmodal}
                className="flex items-center gap-1 w-fit sm:h-9 h-6 text-[12px] !bg-[#E50914] border border-[#E50914] !rounded-full px-4 cursor-pointer"
              >
                <span className='text-[#ffffff] font-[400] text-[12px] 2xl:text-[16px] 3xl:text-lg 4xl:text-xl'>Add funds</span>
                <IconPlus size={16} className='hidden sm:block 2xl:size-6' color='white' />
              </button>
            </div>
          </div>
        </div> */}

        <div className="pl-1">
          <h1 className="text-xl md:text-lg font-semibold">Earning Amount</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Available Balance:</span>
          <span className=" text-black/80 px-4 py-1 rounded-lg text-lg font-bold shadow-md border-2 border-blue-600"> ₹ {walletAmount} </span>
        </div>

        {/* <div className="flex max-sm:flex-wrap max-sm:gap-[10px] justify-end max-sm:justify-center items-center"> */}
        {/* <div className="relative">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4"
                            preserveAspectRatio="xMidYMid meet"
                        >
                            <path
                                d="M6 15C5.6145 15.5228 5.45775 15.705 5.14125 15.7448C4.82475 15.7845 4.605 15.6022 4.16625 15.24C2.53575 13.89 1.5 11.8687 1.5 9.61125C1.5 5.54625 4.85775 2.25 9 2.25C13.1422 2.25 16.5 5.5455 16.5 9.61125C16.5 11.8687 15.4642 13.8892 13.8337 15.24C13.395 15.603 13.176 15.7845 12.8588 15.7448C12.5423 15.705 12.3855 15.5228 12 15M10.125 7.875L13.5 3.75"
                                stroke="#2B2B2B"
                                strokeOpacity="0.6"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M9 10.125C9.62132 10.125 10.125 9.62132 10.125 9C10.125 8.37868 9.62132 7.875 9 7.875C8.37868 7.875 7.875 8.37868 7.875 9C7.875 9.62132 8.37868 10.125 9 10.125Z"
                                stroke="#2B2B2B"
                                strokeOpacity="0.6"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <select
                            className="pl-8 pr-2 py-[6px] text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-0"
                            value={limit}
                            onChange={updateLimit}
                        >
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="30">30</option>
                            <option value="40">40</option>
                            <option value="50">50</option>
                        </select>
                    </div> */}

        {/* <div className='border border-[#ced4da] rounded-sm ml-2 relative'>
          <input
            type='text'
            placeholder='Search transactions...'
            className='focus:outline-none text-sm pl-6 py-1 '
            value={searchQuery}
            onChange={updateSearchQuery}
          />
          <div className='absolute left-0 top-2 px-1'>
            <IconSearch size={16} color='#ced4da' />
          </div>
        </div> */}

        {/* </div> */}
      </div >

      <div className="w-full relative overflow-x-auto rounded-[4px] border-[0.6px] border-[#979797]/40" >
        <table className="w-full text-left border-collapse">
          <thead className="truncate border-b-[0.6px] border-b-[#979797]/40 bg-[#F3F3F3]">
            <tr>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Ref ID
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Date
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Dairy Name
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Author Name
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  User Name
                </p>
              </th>

              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Author Amount
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Admin Amount
                </p>
              </th>
              <th scope="col" className="px-4 py-3">
                <p className='text-[#2B2B2B] text-[14px] not-italic font-[500] leading-[18px]'>
                  Total Amount
                </p>
              </th>

            </tr>
          </thead>
          <tbody>
            {
              isLoadingEffect === false ?
                adminWalletTransactionsData?.length > 0 ?
                  adminWalletTransactionsData?.map((wallet, index) =>
                    <tr
                      key={index}
                      className="truncate border-b-[0.6px] border-b-[#979797]/40">
                      <td className="truncate px-4 py-3 whitespace-nowrap">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          {wallet?.wallet_uuid}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          {dayjs(wallet?.created_at).format('DD MMM YYYY')}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          {wallet?.diary_name || "-----"}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          {wallet?.author_name}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          {wallet?.subscriber_name}
                        </p>
                      </td>

                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          ₹ {wallet?.diary_author_share_amount}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          ₹ {wallet?.admin_share_amount}
                        </p>
                      </td>
                      <td className="px-4 py-3 truncate">
                        <p className='text-[#2B2B2B] text-[12px] not-italic font-[500] leading-[18px]'>
                          ₹ {wallet?.total_amount}
                        </p>
                      </td>

                    </tr>
                  )
                  :
                  <tr>
                    <td colSpan={7} className='text-center py-4'>
                      <p className='text-[#4A4D53CC] text-[14px] not-italic font-[400] leading-[18px]'>
                        No data found
                      </p>
                    </td>
                  </tr>
                :
                <Tableloadingeffect colspan={7} tr={10} />
            }
          </tbody>
        </table>
        <div className="flex justify-end items-end py-4 px-3">
          <Pagination
            totalpages={totalpages}
            value={page}
            onChange={onpagechange}
            color='#044093'
          />
        </div>
        {
          errorMessage !== '' &&
          <Errorpanel
            errorMessages={errorMessage}
          />
        }
      </div>


    </>
  )
}

export default Adminwalletwrapper 