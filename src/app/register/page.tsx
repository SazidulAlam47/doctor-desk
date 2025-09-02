"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import Tabs from "./components/Tabs";
import PatientForm from "./components/PatientForm";
import DoctorForm, { DoctorFormData } from "./components/DoctorForm";
import Container from "@/components/Container";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://appointment-manager-node.onrender.com/api/v1";

const RegisterPage = () => {
    const [activeTab, setActiveTab] = useState<"PATIENT" | "DOCTOR">("PATIENT");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [specializations, setSpecializations] = useState<string[] | null>(
        null
    );
    const [specError, setSpecError] = useState<string | null>(null);

    // Lazy fetch specializations when Doctor tab is first opened
    const fetchSpecializations = async () => {
        if (specializations) return;
        try {
            setSpecError(null);
            const res = await axios.get<string[]>(`${API_URL}/specializations`);
            setSpecializations(res.data);
        } catch (e: any) {
            setSpecError("Failed to load specializations");
        }
    };

    const onTabChange = (tab: "PATIENT" | "DOCTOR") => {
        setActiveTab(tab);
        if (tab === "DOCTOR") fetchSpecializations();
    };

    // Submit handlers

    const onSubmitDoctor = async (values: DoctorFormData) => {
        setIsSubmitting(true);
        try {
            await axios.post(`${API_URL}/auth/register/doctor`, values);
            window.location.href = "/login?registered=1";
        } catch (e: any) {
            alert(e?.response?.data?.message || "Registration failed");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container>
            <div className="mx-auto max-w-lg py-10">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Create your account
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Register as a patient or a doctor to start managing
                        appointments.
                    </p>
                </div>

                <Tabs activeTab={activeTab} onTabChange={onTabChange} />

                <div className="mt-6 rounded-lg border bg-white p-5">
                    {activeTab === "PATIENT" ? (
                        <PatientForm />
                    ) : (
                        <DoctorForm
                            onSubmit={onSubmitDoctor}
                            isSubmitting={isSubmitting}
                            specializations={specializations}
                            specError={specError}
                        />
                    )}
                </div>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-blue-600 hover:underline"
                    >
                        Log in
                    </Link>
                </p>
            </div>
        </Container>
    );
};

export default RegisterPage;
