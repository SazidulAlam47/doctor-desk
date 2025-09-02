"use client";
import { useState } from "react";
import Link from "next/link";
import Tabs from "./components/Tabs";
import PatientForm from "./components/PatientForm";
import DoctorForm from "./components/DoctorForm";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const RegisterPage = () => {
    const [activeTab, setActiveTab] = useState<"PATIENT" | "DOCTOR">("PATIENT");

    return (
        <Container className="min-h-[calc(100dvh-200px)]">
            <div className="mx-auto max-w-lg py-10">
                <SectionHeading
                    title="Create your account"
                    description="Register as a patient or a doctor to start managing
                        appointments."
                />
                <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="mt-6 rounded-lg border bg-white p-5">
                    {activeTab === "PATIENT" ? <PatientForm /> : <DoctorForm />}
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
