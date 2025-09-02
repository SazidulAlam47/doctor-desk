"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import DFrom from "@/components/form/DFrom";
import DInput from "@/components/form/DInput";
import DSelect, { SelectOptions } from "@/components/form/DSelect";
import { FieldValues } from "react-hook-form";
import { doctorRegisterSchema } from "@/schemas/auth.schema";
import Button from "@/components/Button";
import { useGetAllSpecializationsQuery } from "@/redux/api/specializationApi";
import {
    useLoginMutation,
    useRegisterDoctorMutation,
} from "@/redux/api/auth.api";
import {
    authKey,
    doctorRegisterDefaultValues,
} from "@/constants/auth.constant";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { setToLocalStorage } from "@/utils/localStorage";
import { setCookies } from "@/services/actions/cookiesAction";

const DoctorForm = () => {
    const { data: specializations, isLoading } =
        useGetAllSpecializationsQuery(undefined);

    const [registerDoctor] = useRegisterDoctorMutation();
    const [login] = useLoginMutation();
    const router = useRouter();

    const handleDoctorRegister = async (data: FieldValues) => {
        const toastId = toast.loading("Creating account...");
        try {
            const registerRes = await registerDoctor(data).unwrap();
            if (registerRes) {
                const loginRes = await login({
                    email: registerRes.email,
                    password: data.password,
                    role: "DOCTOR",
                }).unwrap();
                const token = loginRes.token;
                if (token) {
                    setToLocalStorage(authKey, token);
                    await setCookies(authKey, token);
                    router.push("/doctor/dashboard");
                    toast.success("Login successful!", { id: toastId });
                }
            }
        } catch (error: any) {
            toast.error(error.message || error.data || "Something went wrong", {
                id: toastId,
            });
        }
    };

    const specializationOptions: SelectOptions =
        specializations?.map((spec) => ({
            value: spec,
            label: spec,
        })) || [];

    return (
        <DFrom
            onSubmit={handleDoctorRegister}
            resolver={zodResolver(doctorRegisterSchema)}
            defaultValues={doctorRegisterDefaultValues}
        >
            <DInput name="name" label="Name" placeholder="Enter your name" />
            <DInput name="email" label="Email" placeholder="Enter your email" />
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
                disabled={isLoading}
            />

            <DInput
                name="photo_url"
                label="Photo URL (optional)"
                placeholder="Enter your Photo URL"
            />
            <Button type="submit" disabled={isLoading}>
                Create Doctor Account
            </Button>
        </DFrom>
    );
};

export default DoctorForm;
