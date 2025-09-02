"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import DFrom from "@/components/form/DFrom";
import DInput from "@/components/form/DInput";
import Button from "@/components/Button";
import { FieldValues } from "react-hook-form";
import { patientRegisterSchema } from "@/schemas/auth.schema";
import {
    useLoginMutation,
    useRegisterPatientMutation,
} from "@/redux/api/auth.api";
import { toast } from "sonner";
import { setToLocalStorage } from "@/utils/localStorage";
import { authKey } from "@/constants/auth.constant";
import { useRouter } from "next/navigation";
import { setCookies } from "@/services/actions/cookiesAction";

const PatientForm = () => {
    const [registerPatient] = useRegisterPatientMutation();
    const [login] = useLoginMutation();
    const router = useRouter();

    const handlePatientRegister = async (data: FieldValues) => {
        const toastId = toast.loading("Creating account...");
        try {
            const registerRes = await registerPatient(data).unwrap();
            if (registerRes) {
                const loginRes = await login({
                    email: registerRes.email,
                    password: data.password,
                    role: "PATIENT",
                }).unwrap();
                const token = loginRes.token;
                if (token) {
                    setToLocalStorage(authKey, token);
                    await setCookies(authKey, token);
                    router.push("/patient/dashboard");
                    toast.success("Login successful!", { id: toastId });
                }
            }
        } catch (error: any) {
            toast.error(error.message || error.data || "Something went wrong", {
                id: toastId,
            });
        }
    };

    return (
        <DFrom
            onSubmit={handlePatientRegister}
            resolver={zodResolver(patientRegisterSchema)}
        >
            <DInput name="name" label="Name" placeholder="Enter your name" />
            <DInput name="email" label="Email" placeholder="Enter your email" />
            <DInput
                type="password"
                name="password"
                label="Password"
                placeholder="Enter your password"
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
