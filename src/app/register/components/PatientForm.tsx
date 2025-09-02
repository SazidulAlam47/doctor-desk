"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import DFrom from "@/components/form/DFrom";
import DInput from "@/components/form/DInput";
import Button from "@/components/Button";
import { FieldValues } from "react-hook-form";
import { patientRegisterSchema } from "@/schemas/auth.schema";

const PatientForm = () => {
    const handlePatientRegister = (data: FieldValues) => {
        console.log(data);
    };

    return (
        <DFrom
            onSubmit={handlePatientRegister}
            resolver={zodResolver(patientRegisterSchema)}
        >
            <DInput name="name" label="Name" placeholder="Enter your name" />
            <DInput name="email" label="Email" placeholder="Enter your email" />
            <DInput
                name="password"
                label="Password"
                placeholder="Enter your Password"
            />
            <DInput
                name="photo_url"
                label="Photo URL (optional)"
                placeholder="Enter your Photo URL"
            />
            <Button type="submit">Create Patient Account</Button>
        </DFrom>
    );
};

export default PatientForm;
