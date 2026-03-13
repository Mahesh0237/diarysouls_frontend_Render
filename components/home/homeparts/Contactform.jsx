'use client'
import React, { useEffect, useState } from 'react'
import { Button, Loadingoverlay, Textarea, Textinput } from "@nayeshdaggula/tailify";
import { useUserDetails } from "@/components/zustand/useUserDetails";
import { toast } from "react-toastify";
import Enquiryapi from "@/components/api/Enquiryapi";
import Errorpanel from '@/components/shared/Errorpanel';
function Contactform() {

    const userInfo = useUserDetails((state) => state.user_info)
    const [isLoadingEffect, setIsLoadingEffect] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const [name, setName] = useState(userInfo?.first_name || '')
    const [nameError, setNameError] = useState('')
    const updateName = (e) => {
        setName(e.target.value)
        setNameError('')
    }

    const [email, setEmail] = useState(userInfo?.email || '')
    const [emailError, setEmailError] = useState('')
    const updateEmail = (e) => {
        setEmail(e.target.value)
        setEmailError('')
    }

    const [mobileNumber, setMobileNumber] = useState(userInfo?.phone_number || '')
    const [mobileNumberError, setMobileNumberError] = useState('')
    const updateMobileNumber = (e) => {
        let value = e.target.value
        if (isNaN(value)) {
            return false
        }
        if (value.length > 10) {
            return false
        }
        setMobileNumber(value)
    }

    const [message, setMessage] = useState('')
    const [messageError, setMessageError] = useState('')
    const updateMessage = (e) => {
        setMessage(e.target.value)
        setMessageError('')
    }

    const handleContactFormSubmit = (e) => {
        e.preventDefault()
        setIsLoadingEffect(true)
        if (name === '') {
            setNameError('Name is required')
            setIsLoadingEffect(false)
            return false
        }
        if (email === '') {
            setEmailError('Email is required')
            setIsLoadingEffect(false)
            return false
        }
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        if (!emailPattern.test(email)) {
            setEmailError('Invalid email address');
            setIsLoadingEffect(false);
            return false;
        }

        // if (mobileNumber === '') {
        //     setMobileNumberError('Mobile number is required')
        //     setIsLoadingEffect(false)
        //     return false
        // }

        // if (!/^\d{10}$/.test(mobileNumber)) {
        //     setMobileNumberError('Mobile number must be exactly 10 digits');
        //     setIsLoadingEffect(false);
        //     return false;
        // }

        if (message === '') {
            setMessageError('Message is required')
            setIsLoadingEffect(false)
            return false
        }

        let data = {
            name: name,
            email: email,
            mobile: mobileNumber,
            message: message,
            user_id: userInfo?.user_id || null
        }

        Enquiryapi.post('/submitenquiry', data)
            .then((response) => {
                const data = response.data
                if (data.status === 'error') {
                    let finalresponse = {
                        "message": data.message,
                        "server_res": data
                    }
                    setErrorMessage(finalresponse)
                    setIsLoadingEffect(false)
                    return false
                } else {
                    toast.success(data?.message)
                    setIsLoadingEffect(false)
                    setName('')
                    setEmail('')
                    setMobileNumber('')
                    setMessage('')
                    return false
                }
            }).catch((error) => {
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
                setIsLoadingEffect(false);
                return false;
            })
    }

    useEffect(() => {
        setName(userInfo?.name || '')
        setEmail(userInfo?.email || '')
        setMobileNumber(userInfo?.phone_number || '')
    }, [userInfo])
    return (
        <div className='relative'>
            <form onSubmit={handleContactFormSubmit} className="flex flex-col space-y-[1.8vh] pt-4">
                <Textinput
                    label="Full Name"
                    labelClassName="text-[#000] font-[500] text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px]"
                    placeholder="Enter Full Name"
                    inputClassName="h-9 2xl:h-15 pl-3 rounded-sm border border-[#2b2b2b]/60 text-[13px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px] w-full focus:outline-none"
                    value={name}
                    onChange={updateName}
                    error={nameError}
                    withAsterisk
                />
                <Textinput
                    label="Email Address"
                    labelClassName="text-[#000] font-[500] text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px]"
                    placeholder="Enter Email Address"
                    inputClassName="h-9 2xl:h-15 pl-3 rounded-sm border border-[#2b2b2b]/60 text-[13px] w-full focus:outline-none"
                    value={email}
                    onChange={updateEmail}
                    error={emailError}
                    withAsterisk
                />
                <Textinput
                    label="Mobile Number"
                    placeholder="Mobile Number (optional)"
                    value={mobileNumber}
                    onChange={updateMobileNumber}
                    labelClassName="text-[#000] font-[500] text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px]"
                    inputClassName="h-9 2xl:h-15 pl-3 rounded-sm border border-[#2b2b2b]/60 text-[13px] w-full focus:outline-none"
                />
                <Textarea
                    label="Message"
                    labelClassName="text-[#000] font-[500] text-[14px] 2xl:text-[18px] 3xl:text-[20px] 4xl:text-[24px]"
                    placeholder="Message"
                    textareaClassName="h-24 2xl:h-36 pl-3 pt-2 rounded-sm border border-[#2b2b2b]/60 text-[13px] w-full focus:outline-none"
                    value={message}
                    onChange={updateMessage}
                    error={messageError}
                    withAsterisk
                />
                <Button
                    // onClick={handleContactFormSubmit}
                    type='submit'
                    disabled={isLoadingEffect}
                    className="!w-full md:!w-fit !h-9 2xl:!h-11 font-inter font-[500] !text-[16px] md:!text-[12px] lg:!text-[13px] 2xl:!text-[15px] 3xl:!text-[16px] 4xl:!text-[17px] !bg-[#044093] hover:!text-[#fff] !px-[1.5vw] !py-[0.5vw] !rounded-[2px] !md:rounded-[5px]">
                    Submit
                </Button>
            </form>

            {
                isLoadingEffect &&
                <div className='absolute top-0 left-0 w-full h-full bg-[#2b2b2bcc] flex flex-row justify-center items-center z-50'>
                    <Loadingoverlay visible={isLoadingEffect} overlayBg='' />
                </div>
            }
            {
                errorMessage !== "" &&
                <Errorpanel
                    errorMessages={errorMessage}
                />
            }
        </div>
    )
}

export default Contactform