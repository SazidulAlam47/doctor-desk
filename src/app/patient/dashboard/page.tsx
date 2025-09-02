"use client";

import Container from "@/components/Container";
import Loader from "@/components/Loader";
import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import checkUrl from "@/utils/checkUrl";
import Image from "next/image";
import avatar from "@/assets/male-doctor-avatar.jpg";
import Pagination from "@/components/Pagination";
import { useState } from "react";

const DoctorDashboardPage = () => {
    const [page, setPage] = useState(1);
    const { data: doctorsData, isLoading } = useGetAllDoctorsQuery({
        page,
        limit: 10,
    });

    if (isLoading) {
        return <Loader />;
    }

    return (
        <Container>
            <div className="py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    Available Doctors
                </h1>

                {doctorsData?.doctors && doctorsData.doctors.length > 0 ? (
                    <div className="overflow-x-auto shadow-lg rounded-lg">
                        <table className="min-w-full bg-white border border-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Specialization
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {doctorsData.doctors.map((doctor) => (
                                    <tr
                                        key={doctor.id}
                                        className="hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap ml-4 text-sm font-medium text-gray-900">
                                            {doctor.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap ml-4 text-sm font-medium text-gray-900">
                                            {doctor.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {doctor.specialization ||
                                                    "General"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button className="text-green-600 hover:text-green-900 px-3 py-1 border border-green-600 rounded hover:bg-green-50 transition-colors">
                                                Book Appointment
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="text-gray-500 text-lg">
                            No doctors available at the moment.
                        </div>
                        <p className="text-gray-400 mt-2">
                            Please check back later.
                        </p>
                    </div>
                )}

                {doctorsData?.meta && (
                    <div className="mt-2 flex items-center justify-between">
                        <div className="text-sm text-gray-700">
                            Showing{" "}
                            <span className="font-medium">
                                {doctorsData.meta.page}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium">
                                {doctorsData.meta.totalPages}
                            </span>{" "}
                            pages
                        </div>
                        <Pagination
                            currentPage={page}
                            setPage={setPage}
                            totalPage={doctorsData.meta.totalPages}
                        />
                        <div className="text-sm text-gray-700">
                            Total:{" "}
                            <span className="font-medium">
                                {doctorsData.meta.total}
                            </span>{" "}
                            doctors
                        </div>
                    </div>
                )}
            </div>
        </Container>
    );
};

export default DoctorDashboardPage;
