'use client'
import React from 'react'

function Sharedpermissionlist({
    mainPages, updateMainPages,
    employeePage, updateEmployeePage,
    usersPage, updateUsersPage,
    settingsPage, updateSettingsPage,
    enquiresPage, updateEnquiresPage,
    diariesPage, updateDiariesPage,
    teamPage, updateTeamPage,
    withdrawalPage, updateWithdrawalPage,
    paymentHistoryPage, updatePaymentHistoryPage,
    adminWalletPage, updateAdminWalletPage,
}) {
    // Handler functions for checkbox changes
    const handleMainPagesChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newMainPages = isChecked
            ? [...mainPages, value]
            : mainPages.filter(item => item !== value);
        updateMainPages(newMainPages);
    };

    const handleEmployeePageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newEmployeePage = isChecked
            ? [...employeePage, value]
            : employeePage.filter(item => item !== value);
        updateEmployeePage(newEmployeePage);
    };

    const handleTeamPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newTeamPage = isChecked
            ? [...teamPage, value]
            : teamPage.filter(item => item !== value);
        updateTeamPage(newTeamPage);
    };

    const handleUsersPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newUsersPage = isChecked
            ? [...usersPage, value]
            : usersPage.filter(item => item !== value);
        updateUsersPage(newUsersPage);
    };

    const handleEnquirePageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newEnquire = isChecked
            ? [...enquiresPage, value]
            : enquiresPage.filter(item => item !== value);
        updateEnquiresPage(newEnquire);
    };

    const handleSettingsPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newSettingsPage = isChecked
            ? [...settingsPage, value]
            : settingsPage.filter(item => item !== value);
        updateSettingsPage(newSettingsPage);
    };

    const handleDiariesPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newDiariesPage = isChecked
            ? [...diariesPage, value]
            : diariesPage.filter(item => item !== value);
        updateDiariesPage(newDiariesPage);
    };

    const handleWithdrawalPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newWithdrawalPage = isChecked
            ? [...withdrawalPage, value]
            : withdrawalPage.filter(item => item !== value);
        updateWithdrawalPage(newWithdrawalPage);
    };

    const handlePaymentHistoryPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newPaymentHistroyPage = isChecked
            ? [...paymentHistoryPage, value]
            : paymentHistoryPage.filter(item => item !== value);
        updatePaymentHistoryPage(newPaymentHistroyPage);
    };

    const handleAdminWalletPageChange = (e) => {
        const value = e.target.value;
        const isChecked = e.target.checked;
        const newAdminWalletPage = isChecked
            ? [...adminWalletPage, value]
            : adminWalletPage.filter(item => item !== value);
        updateAdminWalletPage(newAdminWalletPage);
    };

    return (
        <div className="pt-4">
            {/* Main Pages Section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Main Pages</p>
                <div className="flex flex-wrap gap-4">
                    {[
                        { value: "employee_page", label: "Employees" },
                        { value: "users_page", label: "Users" },
                        { value: "diaries_page", label: "Diaries" },
                        { value: "teams_page", label: "Teams" },
                        { value: "withdrawal_page", label: "Withdrawal" },
                        { value: "payment_page", label: "Subscription Payment History" },
                        { value: "admin_wallet_page", label: "Admin Wallet" },
                        { value: "enquires_page", label: "Enquires" },
                        { value: "settings_page", label: "Settings" },
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={mainPages?.includes(item.value)}
                                onChange={handleMainPagesChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <hr className="my-4 border-gray-200" />

            {/* //employee section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Employee Page</p>
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "add_employee", label: "Add Employee" },
                        { value: "edit_employee", label: "Edit Employee" },
                        { value: "delete_employee", label: "Delete Employee" },
                        { value: "view_employee", label: "View Employee" },
                        { value: "personalinfo_tab", label: "Edit Personal Info" },
                        { value: "change_password_tab", label: "Edit Password" },
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={employeePage?.includes(item.value)}
                                onChange={handleEmployeePageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <hr className="my-4 border-gray-200" />

            {/* Users Page Section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Users Page</p>
                <hr className="my-2 border-gray-200" />
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "add_user", label: "Add User" },
                        { value: "edit_user", label: "Edit User" },
                        { value: "delete_user", label: "Delete User" },
                        { value: "view_user", label: "View User" },
                        { value: "personalinfo_tab", label: "Personalinfo Tab" },
                        { value: "change_password_tab", label: "Change Password Tab" }
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={usersPage?.includes(item.value)}
                                onChange={handleUsersPageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <hr className="my-4 border-gray-200" />

            {/*diaries_page section*/}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Diaries Page</p>
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "view_diary", label: "View Diary" },
                        { value: "delete_diary", label: "Delete Diary" },
                        { value: "featured_diary", label: "Featured Diary" },
                        { value: "unfeatured_diary", label: "Unfeatured Diary" },
                        { value: "suspend_diary", label: "Suspend Diary" },
                        { value: "unsuspend_diary", label: "Unsuspend Diary" }
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={diariesPage?.includes(item.value)}
                                onChange={handleDiariesPageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <hr className="my-4 border-gray-200" />

            {/* //Team section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Team Page</p>
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "add_team", label: "Add Team" },
                        { value: "edit_team", label: "Edit Team" },
                        { value: "delete_team", label: "Delete Team" },
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={teamPage?.includes(item.value)}
                                onChange={handleTeamPageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="my-4 border-gray-200" />

            {/* //Withdrawal section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Withdrawal Page</p>
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "view_withdrawal", label: "View Withdrawal" },
                        { value: "update_withdrawal", label: "Update Withdrawal" },
                        { value: "cancel_withdrawal", label: "Cancel Withdrawal" },
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={withdrawalPage?.includes(item.value)}
                                onChange={handleWithdrawalPageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="my-4 border-gray-200" />
            {/* Enquires Page Section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Enquires Page</p>
                <hr className="my-2 border-gray-200" />
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "view_enquiry", label: "View Enquiry" },
                        { value: "delete_enquiry", label: "Delete Enquiry" },
                    ].map((item) => (
                        <label key={item.value} className="inline-flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={enquiresPage?.includes(item.value)}
                                onChange={handleEnquirePageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <hr className="my-4 border-gray-200" />

            {/* Settings Page Section */}
            <div className="mb-6">
                <p className='font-bold text-sm mb-2'>Settings Page</p>
                <hr className="my-2 border-gray-200" />
                <div className="flex flex-wrap gap-4 mt-3">
                    {[
                        { value: "companyinfo_tab", label: "Companyinfo Tab" },
                        { value: "themesettings_tab", label: "Theme Settings Tab" },
                        { value: "other_settings", label: "Other Settings" },
                        { value: "update_company_info", label: "Update Company Info" },
                        { value: "update_logos", label: "Update Logos" },
                        { value: "add_category", label: "Add Category" },
                        { value: "edit_category", label: "Edit Category" },
                        { value: "delete_category", label: "Delete Category" },




                    ].map((item) => (
                        <label key={item.value} className="flex items-center">
                            <input
                                type="checkbox"
                                className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                                value={item.value}
                                checked={settingsPage?.includes(item.value)}
                                onChange={handleSettingsPageChange}
                            />
                            <span className="ml-2 text-sm">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <hr className="my-4 border-gray-200" />




        </div>
    );
}

export default Sharedpermissionlist;