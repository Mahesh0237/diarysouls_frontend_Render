"use client";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { Modal, Pagination } from "@nayeshdaggula/tailify";
import Addcategories from "./Addcategories";
import TableLoadingEffect from "@/components/shared/Tableloadingeffect";
import { useEmployeDetails } from "@/components/zustand/useEmployeDetails";
import Settingsapi from "@/components/api/Settingsapi";
import Updatecategory from "./Updatecategory";
import Errorpanel from "@/components/shared/Errorpanel";
import DeleteModal from "@/components/shared/DeleteModal";

function Categorieswrapper({ permissions }) {
    const access_token = useEmployeDetails((state) => state.access_token);
    const [isLoading, setIsLoading] = useState(false);
    const [categoryData, setCategoryData] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [totalPages, setTotalPages] = useState(0);
    const [totalCount, setTotalCount] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const handlePageChange = useCallback((value) => {
        setPage(value);
        getCategorydata(value, limit);
        setIsLoading(true);
    }, []);

    async function getCategorydata(newPage, newLimit) {
        await Settingsapi.get("/getallcategories", {
            params: {
                page: newPage,
                limit: newLimit,
            },
        })
            .then((response) => {
                const data = response.data;
                if (data.status === "error") {
                    let finalResponse;
                    finalResponse = {
                        message: data.message,
                        server_res: data,
                    };
                    setErrorMessage(finalResponse);
                    setIsLoading(false);
                    return;
                }
                setCategoryData(data?.category_data || []);
                setTotalCount(data.totalcategoriescount);
                setTotalPages(data.totalpages);
                setIsLoading(false);
            })
            .catch((error) => {
                console.log("Error:", error);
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
                setIsLoading(false);
            });
    }

    const refreshCategoryData = useCallback(() => {
        getCategorydata(page, limit);
    }, []);

    useEffect(() => {
        getCategorydata(page, limit);
    }, []);

    const [categoryId, setCategoryId] = useState("");
    const [editCategoryModal, setEditCategoryModal] = useState(false);
    const openEditCategoryModal = (cat_id) => {
        setEditCategoryModal(true);
        setCategoryId(cat_id);
    };

    const closeEditCategoryModal = () => {
        setEditCategoryModal(false);
    };

    const [categoryDeleteModal, setCategoryDeleteModal] = useState(false);
    const openCategoryDeleteModal = (id) => {
        setCategoryDeleteModal(true);
        setCategoryId(id);
    };
    const closeCategoryDeleteModal = () => {
        setCategoryDeleteModal(false);
    };

    const handleDeleteCategory = async (cat_id) => {
        setIsLoading(true);
        await Settingsapi.post(
            "/deletecategory",
            {
                category_id: cat_id,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${access_token}`,
                },
            }
        )
            .then((res) => {
                let data = res.data;
                if (data.status === "error") {
                    let finalResponse;
                    finalResponse = {
                        message: data.message,
                        server_res: data,
                    };
                    setErrorMessage(finalResponse);
                    setIsLoading(false);
                    return false;
                }
                toast.success("Category deleted successfully", {
                    position: "top-right",
                    autoClose: 2000,
                });
                closeCategoryDeleteModal();
                setCategoryId("");
                refreshCategoryData();
                setIsLoading(false);
                return false;
            })
            .catch((error) => {
                console.log("Error:", error);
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
                setIsLoading(false);
                return false;
            });
    };

    return (
        <>
            <div className="flex justify-between items-center py-4 px-[1vw]">
                <p className=" text-[18px] font-semibold">Categories</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 overflow-x-hidden max-sm:px-5 md:px-[1vw]">
                <div className="max-sm:basis-[100%] basis-[25%] w-full">
                    <Addcategories refreshCategoryData={refreshCategoryData} permissions={permissions} />
                </div>
                <div className="max-sm:basis-[100%] basis-[75%] bg-white w-full relative overflow-hidden shadow-sm rounded-lg border-[0.1px] border-[#979797]/40">
                    <div className="overflow-x-auto overflow-y-auto">
                        <div>
                            <table className="w-full text-left border-collapse">
                                <thead className="border-b-[0.1px] border-b-[#979797]/40">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 w-[60px]">
                                            <p className="text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">SL#</p>
                                        </th>
                                        <th scope="col" className="px-4 py-3 w-[60%]">
                                            <p className="text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Name</p>
                                        </th>
                                        <th scope="col" className="px-4 py-3 w-[120px] text-center">
                                            <p className="text-[#2B2B2B] text-[14px] font-[500] leading-[18px]">Actions</p>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#101828] text-[14px] font-medium leading-[18px]">
                                    {isLoading === false ? (
                                        categoryData.length > 0 ? (
                                            categoryData.map((category, index) => (
                                                <tr key={index} className="border-b border-[#A1A5AD]">
                                                    <td className="px-4 py-3 text-[#667085] text-[13px] font-[500] w-[60px]">
                                                        {category?.category_id}
                                                    </td>
                                                    <td className="px-4 py-3 text-[#667085] text-[13px] font-[500] truncate w-[60%]">
                                                        {category.category}
                                                    </td>
                                                    <td className="text-center w-[120px]">
                                                        <div className="flex justify-center items-center gap-3">
                                                            {permissions?.settings_page?.includes("edit_category") && (
                                                                <div className="cursor-pointer" onClick={() => openEditCategoryModal(category.category_id)}>
                                                                    <IconEdit size={20} />
                                                                </div>
                                                            )}
                                                            {permissions?.settings_page?.includes("delete_category") && (
                                                                <div className="cursor-pointer" onClick={() => openCategoryDeleteModal(category.category_id)}>
                                                                    <IconTrash color="#ff5555" size={20} />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={3} className="text-center py-4">
                                                    <p className="text-[#4A4D53CC] text-[14px] font-[400]">No data found</p>
                                                </td>
                                            </tr>
                                        )
                                    ) : (
                                        <TableLoadingEffect colspan={3} tr={4} />
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex justify-end items-end py-4 px-3">
                        <Pagination
                            totalpages={totalPages}
                            value={page}
                            color="#044093"
                            onChange={handlePageChange}
                            activePageClass='bg-[#00AEEF] text-white'
                        />
                    </div>
                </div>
            </div>

            <Modal
                open={editCategoryModal}
                onClose={closeEditCategoryModal}
                size="md"
                zIndex={9999}
                withCloseButton={false}
                containerClassName="relative z-[9999] overflow-y-auto max-h-[80vh]"
            >
                {editCategoryModal &&
                    <Updatecategory
                        closeEditCategoryModal={closeEditCategoryModal}
                        refreshCategoryData={refreshCategoryData}
                        categoryId={categoryId}
                    />
                }
            </Modal>

            <DeleteModal
                title='Delete Category'
                message='Are you sure you want to delete this category?'
                open={categoryDeleteModal}
                onClose={closeCategoryDeleteModal}
                onConfirm={() => handleDeleteCategory(categoryId)}
            />

            {errorMessage !== "" && <Errorpanel errorMessages={errorMessage} />}
        </>
    );
}

export default Categorieswrapper;
