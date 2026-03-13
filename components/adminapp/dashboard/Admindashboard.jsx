'use client'
import React, { useEffect, useState } from 'react'
import Errorpanel from '@/components/shared/Errorpanel'
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails'
import Dashboarduserscount from './parts/Dashboarduserscount'
import Admindashboardapi from '@/components/api/Admindashboardapi'
import Latestdiarycomments from './parts/Latestdiarycomments'
import Latestenquires from './parts/Latestenquires'
import Latestadmidiries from './parts/Latestadmidiries'

function Admindashboard() {
    const userInfo = useEmployeDetails((state) => state.employe_info)
    const access_token = useEmployeDetails((state) => state.access_token)
    const permissions = useEmployeDetails((state) => state.permissions)
    console.log('permissions:', permissions)

    const [usersCount, setUsersCount] = useState(null)
    const [errorMessage, setErrorMessage] = useState(null)

    const [isLoadingCount, setIsLoadingCount] = useState(false)
    async function fetchUsersCount() {
        setIsLoadingCount(true)
        Admindashboardapi.get('getalluserscount', {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((res) => {
                let data = res.data
                if (data.status === "error") {
                    setIsLoadingCount(false)
                    let finalResponse = {
                        "message": data.message,
                        "server_res": data,
                    }
                    setErrorMessage(finalResponse)
                    return false
                }
                setIsLoadingCount(false)
                setUsersCount(data?.users_count)
            })
            .catch((error) => {
                console.log(error)
                setIsLoadingCount(false)
                let finalResponse = {
                    "message": error.message,
                    "server_res": error,
                }
                setErrorMessage(finalResponse)
                return false
            })
    }

    const [latestComments, setLatestComments] = useState([])
    const [latestCommentsLoading, setLatestCommentsLoading] = useState(false)
    async function fetchLatestComments() {
        setLatestCommentsLoading(true)
        Admindashboardapi.get('getlatestdiarycomments', {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((res) => {
                let data = res.data
                if (data.status === "error") {
                    setLatestCommentsLoading(false)
                    let finalResponse = {
                        "message": data.message,
                        "server_res": data,
                    }
                    setErrorMessage(finalResponse)
                    return false
                }
                setLatestCommentsLoading(false)
                setLatestComments(data?.latest_diary_comments || [])
            })
            .catch((error) => {
                console.log('Error:', error);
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
                setLatestCommentsLoading(false);
                return false;
            })
    }

    const [enquiresLoading, setEnquiresLoading] = useState(false)
    const [latestEnquires, setLatestEnquires] = useState([])
    async function fetchLatestEnquires() {
        setEnquiresLoading(true)
        Admindashboardapi.get('getlatestenquires', {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })

            .then((res) => {
                let data = res.data
                if (data.status === "error") {
                    setEnquiresLoading(false)
                    let finalResponse = {
                        "message": data.message,
                        "server_res": data,
                    }
                    setErrorMessage(finalResponse)
                    return false
                }
                setEnquiresLoading(false)
                setLatestEnquires(data?.latest_enquires || [])
            })
            .catch((error) => {
                console.log(error)
                setEnquiresLoading(false)
                let finalResponse = {
                    "message": error.message,
                    "server_res": error,
                }
                setErrorMessage(finalResponse)
                return false
            })
    }

    const [latestDiries, setLatestDiaries] = useState([])
    const [latestDiriesLoading, setLatestDiariesLoading] = useState(false)
    async function fetchLatestDiaries() {
        setLatestDiariesLoading(true)
        Admindashboardapi.get('getlatestdiaries', {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        })
            .then((res) => {
                let data = res.data
                if (data.status === "error") {
                    setLatestDiariesLoading(false)
                    let finalResponse = {
                        "message": data.message,
                        "server_res": data,
                    }
                    setErrorMessage(finalResponse)
                    return false
                }
                setLatestDiariesLoading(false)
                setLatestDiaries(data?.latest_diaries || [])
            })
            .catch((error) => {
                console.log('Error:', error);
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
                setLatestDiariesLoading(false);
                return false;
            })
    }

    useEffect(() => {
        fetchUsersCount()
        fetchLatestComments()
        fetchLatestEnquires()
        fetchLatestDiaries()
    }, [])

    return (
        <>
            <div className='flex flex-row gap-3'>
                <div className='basis-[65%] flex flex-col gap-2'>
                    <Dashboarduserscount
                        usersCount={usersCount}
                        isLoadingCount={isLoadingCount}
                    />
                    <Latestadmidiries
                        latestDiriesLoading={latestDiriesLoading}
                        latestDiries={latestDiries}
                    />
                </div>
                <div className='basis-[35%]'>
                    <Latestdiarycomments
                        latestCommentsLoading={latestCommentsLoading}
                        latestComments={latestComments}
                    />
                    <Latestenquires
                        latestEnquires={latestEnquires}
                        enquiresLoading={enquiresLoading}
                    />
                </div>
            </div>
            {
                errorMessage !== null &&
                <Errorpanel
                    errorMessages={errorMessage}
                />
            }
        </>
    )
}

export default Admindashboard
