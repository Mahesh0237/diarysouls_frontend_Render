'use client'
import Settingsapi from '@/components/api/Settingsapi'
import Errorpanel from '@/components/shared/Errorpanel'
import LoadingOverlay from '@/components/shared/LoadingOverlay'
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails'
import { Button, Textinput } from '@nayeshdaggula/tailify'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

function Addcategories({ refreshCategoryData, permissions }) {
    const access_token = useEmployeDetails(state => state.access_token);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [category, setCategory] = useState('');
    const [categoryError, setCategoryerror] = useState('');

    const updateCategory = (e) => {
        setCategory(e.target.value);
        setCategoryerror('');
        setErrorMessage('');
    }

    const handleSubmit = async () => {
        setIsLoading(true);
        if (category === '') {
            setIsLoading(false)
            setCategoryerror('Please enter the category')
            return (false)
        }

        await Settingsapi.post('/addcategory', {
            category: category,
        }, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`,
            }
        })
            .then((res) => {
                let data = res.data
                if (data.status === "error") {
                    let finalResponse;
                    finalResponse = {
                        "message": data.message,
                        "server_res": data
                    }
                    setErrorMessage(finalResponse)
                    setIsLoading(false)
                    return false
                }
                setCategory('')
                toast.success("Category added successfully", {
                    position: "top-right",
                    autoClose: 2000,
                })
                refreshCategoryData();
                setIsLoading(false)
                return false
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
                setIsLoading(false);
                return false
            })

    }

    return (
        <div className="self-baseline shadow-sm px-3 rounded-lg bg-transparent border-[1px] border-[#272727]/40 relative">
            <div className="py-2 border-b border-gray-300 bg-white">
                <p className="text-[16px] font-semibold">Add New</p>
            </div>
            <div className="py-2 border-b border-gray-300">
                <div className="py-2 flex flex-col">
                    <Textinput
                        type="text"
                        placeholder="Enter Category"
                        name="category"
                        value={category}
                        onChange={updateCategory}
                        className={`w-full px-4 py-2 border rounded-md text-gray-700 !placeholder-[#000] focus:outline-none focus:ring-1 focus:ring-[#00AEEF] focus:border-none ${categoryError ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {categoryError && (
                        <p className="text-red-500 text-sm mt-1">{categoryError}</p>
                    )}
                </div>
            </div>

            {permissions?.settings_page?.includes("add_category") && (
                <div className="py-2">
                    <Button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="cursor-pointer flex justify-center w-full items-center !rounded-md !bg-[#044093] text-white"
                    >
                        <p className="text-sm 2xl:text-[15px]">Add New</p>
                    </Button>
                </div>
            )}
            {
                isLoading &&
                <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                    <LoadingOverlay visible={true} overlayBg='' />
                </div>
            }
            {
                errorMessage !== "" &&
                <Errorpanel
                    errorMessages={errorMessage}
                />
            }

        </div>)
}

export default Addcategories