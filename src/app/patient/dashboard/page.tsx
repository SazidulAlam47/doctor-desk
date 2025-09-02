"use client";

import Container from "@/components/Container";
import Loader from "@/components/Loader";
import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import Pagination from "@/components/Pagination";
import { useState } from "react";
import PaginationSection from "@/components/PaginationSection";
import SpecializationSelect from "./components/SpecializationSelect";
import TableSearch from "@/components/TableSearch";

const DoctorDashboardPage = () => {
    const [page, setPage] = useState(1);
    const [specialization, setSpecialization] = useState("");
    const [search, setSearch] = useState("");
    const { data: doctorsData, isLoading } = useGetAllDoctorsQuery({
        page,
        limit: 10,
        specialization,
        search,
    });

    if (isLoading) {
        return <Loader />;
    }

    return (
        <Container>
            <div className="py-8">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">
                        Available Doctors
                    </h1>
                    <div className="flex gap-2">
                        <SpecializationSelect
                            setSpecialization={setSpecialization}
                        />
                        <TableSearch setSearch={setSearch} />
                    </div>
                </div>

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

                <PaginationSection meta={doctorsData?.meta} setPage={setPage} />
            </div>
        </Container>
    );
};

export default DoctorDashboardPage;
