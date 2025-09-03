"use client";

import Container from "@/components/Container";
import Loader from "@/components/Loader";
import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import { useState } from "react";
import PaginationSection from "@/components/PaginationSection";
import SpecializationSelect from "./components/SpecializationSelect";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import avatar from "@/assets/male-doctor-avatar.jpg";

const PatientDashboardPage = () => {
    const [page, setPage] = useState(1);
    const [specialization, setSpecialization] = useState("");
    const [search, setSearch] = useState("");
    const { data: doctorsData, isLoading } = useGetAllDoctorsQuery({
        page,
        limit: 12,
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
                            setPage={setPage}
                        />
                        <TableSearch setSearch={setSearch} setPage={setPage} />
                    </div>
                </div>

                {doctorsData?.doctors && doctorsData.doctors.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {doctorsData.doctors.map((doctor) => (
                            <div
                                key={doctor.id}
                                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200"
                            >
                                <div className="p-6">
                                    {/* Profile Photo */}
                                    <div className="flex justify-center mb-4">
                                        <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center relative">
                                            <Image
                                                src={avatar}
                                                alt={`Dr. ${doctor.name}`}
                                                width={80}
                                                height={80}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Doctor Name */}
                                    <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                                        Dr. {doctor.name}
                                    </h3>

                                    {/* Email */}
                                    <p className="text-sm text-gray-600 text-center mb-3 truncate">
                                        {doctor.email}
                                    </p>

                                    {/* Specialization */}
                                    <div className="flex justify-center mb-4">
                                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                            {doctor.specialization || "General"}
                                        </span>
                                    </div>

                                    {/* Book Appointment Button */}
                                    <div className="flex justify-center">
                                        <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                                            Book Appointment
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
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

export default PatientDashboardPage;
