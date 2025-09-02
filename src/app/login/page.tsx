"use client";
import Button from "@/components/Button";
import Container from "@/components/Container";
import DFrom from "@/components/form/DFrom";
import DInput from "@/components/form/DInput";
import DSelect from "@/components/form/DSelect";
import SectionHeading from "@/components/SectionHeading";
import {
    authKey,
    loginDefaultValues,
    roleOptions,
} from "@/constants/auth.constant";
import { useLoginMutation } from "@/redux/api/auth.api";
import { loginSchema } from "@/schemas/auth.schema";
import { setCookies } from "@/services/actions/cookiesAction";
import { setToLocalStorage } from "@/utils/localStorage";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FieldValues } from "react-hook-form";
import { toast } from "sonner";

const LoginPage = () => {
    const router = useRouter();
    const [login] = useLoginMutation();

    const handleLogin = async (data: FieldValues) => {
        const toastId = toast.loading("Logging in...");

        try {
            const res = await login(data).unwrap();

            const token = res.token;
            if (token) {
                setToLocalStorage(authKey, token);
                await setCookies(authKey, token);
                router.push(`/${res.user.role.toLowerCase()}/dashboard`);
                toast.success("Login successful!", { id: toastId });
            }
        } catch (error: any) {
            toast.error(error.message || error.data || "Something went wrong", {
                id: toastId,
            });
        }
    };
    return (
        <Container className="min-h-[calc(100dvh-200px)] flex items-center">
            <div className="mx-auto max-w-lg py-10">
                <SectionHeading
                    title="Sign in to manage appointments"
                    description="Access the dashboard to book, track, and update visits securely."
                />

                <div className="mt-6 rounded-lg border bg-white p-5">
                    <DFrom
                        onSubmit={handleLogin}
                        resolver={zodResolver(loginSchema)}
                        defaultValues={loginDefaultValues}
                    >
                        <DInput
                            name="email"
                            label="Email"
                            placeholder="Enter your email"
                        />
                        <DInput
                            name="password"
                            label="Password"
                            placeholder="Enter your password"
                            type="password"
                        />
                        <DSelect
                            name="role"
                            label="Role"
                            placeholder="Select a Role"
                            options={roleOptions}
                        />
                        <Button type="submit">Login</Button>
                    </DFrom>
                </div>
                <p className="mt-4 text-center text-sm text-gray-600">
                    New to Doctor Desk?{" "}
                    <Link
                        href="/register"
                        className="text-blue-600 hover:underline"
                    >
                        Create an account
                    </Link>
                </p>
            </div>
        </Container>
    );
};

export default LoginPage;
