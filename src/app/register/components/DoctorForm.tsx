"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import DFrom from "@/components/form/DFrom";
import DInput from "@/components/form/DInput";
import DSelect, { SelectOptions } from "@/components/form/DSelect";
import { FieldValues } from "react-hook-form";
import { doctorRegisterSchema } from "@/schemas/auth.schema";
import Button from "@/components/Button";

const DoctorForm = () => {
    const handleDoctorRegister = (data: FieldValues) => {
        console.log(data);
    };

    // Convert specializations array to options format
    // const specializationOptions = specializations?.map((spec) => ({
    //     value: spec,
    //     label: spec,
    // })) || [];

    const specializationOptions: SelectOptions = [];

    return (
        <DFrom
            onSubmit={handleDoctorRegister}
            resolver={zodResolver(doctorRegisterSchema)}
        >
            <DInput name="name" label="Name" placeholder="Enter your Name" />
            <DInput name="email" label="Email" placeholder="Enter you email" />
            <DInput
                name="password"
                label="Password"
                placeholder="Enter your password"
                type="password"
            />

            <DSelect
                name="specialization"
                label="Specialization"
                placeholder="Select a specialization"
                options={specializationOptions}
                disabled
            />

            <DInput
                name="photo_url"
                label="Photo URL (optional)"
                placeholder="Enter your Photo URL"
            />
            <Button type="submit">Create Doctor Account</Button>
        </DFrom>
    );
};

export default DoctorForm;
