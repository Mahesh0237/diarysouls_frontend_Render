'use client'
import Settingsapi from '@/components/api/Settingsapi';
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Loadingoverlay, Textinput } from '@nayeshdaggula/tailify';
import Errorpanel from '@/components/shared/Errorpanel';

function Updatecategory({ refreshCategoryData, closeEditCategoryModal, categoryId }) {
    const access_token = useEmployeDetails(state => state.access_token);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [category, setCategory] = useState('')
    const [categoryError, setCategoryError] = useState('')
    const updateCategory = (e) => {
        setCategory(e.target.value)
        setCategoryError('')
        setErrorMessage('')
    }

    const handleEdit = async () => {
        setIsLoading(true)
        if (category === "") {
            setIsLoading(false)
            setCategoryError("Please enter a category")
            return false
        }

        await Settingsapi.post('/editcategory', {
            category_id: categoryId,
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
                toast.success("Category updated successfully", {
                    position: "top-right",
                    autoClose: 2000,
                })
                closeEditCategoryModal()
                refreshCategoryData()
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

    const getSingleCategory = async (id) => {
        setIsLoading(true)
        await Settingsapi.get(`/getsinglecategory`, {
            params: {
                category_id: id
            },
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
                setCategory(data?.category || '')
                setIsLoading(false)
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
            })
    }

    useEffect(() => {
        getSingleCategory(categoryId)
    }, [categoryId])

    return (
        <div className="self-baseline shadow-sm px-3 rounded-lg bg-transparent border-[1px] border-[#272727]/40">
            <div className="py-2 border-b border-gray-300 bg-white">
                <p className="text-[16px] font-semibold">Edit Category</p>
            </div>

            <div className="py-2 border-b border-gray-300">
                <div className="py-2 flex flex-col">
                    <Textinput
                        type="text"
                        placeholder="Enter Category"
                        name="Category"
                        value={category}
                        onChange={updateCategory}
                        className={`w-full px-4 py-2 border rounded-md text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#044093] focus:border-none ${categoryError ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {categoryError && (
                        <p className="text-red-500 text-sm mt-1">{categoryError}</p>
                    )}
                </div>
            </div>

            <div className="py-2 flex flex-row justify-between items-center gap-2">
                <button
                    onClick={closeEditCategoryModal}
                    className="cursor-pointer px-6 py-2 rounded-md bg-[#000] text-white  border-[0.8px] "
                >
                    <p className="text-sm font-medium">Close</p>
                </button>

                <button
                    onClick={handleEdit}
                    disabled={isLoading}
                    className="cursor-pointer px-6 py-2 rounded-md bg-[#044093] text-[#fff] border-[0.8px] border-[#044093]"
                >
                    <p className="text-sm font-medium">Update</p>
                </button>
            </div>
            {
                isLoading &&
                <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                    <Loadingoverlay visible={isLoading} overlayBg='' />
                </div>
            }
            {
                errorMessage !== "" &&
                <Errorpanel
                    errorMessages={errorMessage}
                />
            }

        </div>
    );
}

export default Updatecategory;
