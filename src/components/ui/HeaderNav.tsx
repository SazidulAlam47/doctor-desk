"use client";
import { getUser, userLogout } from "@/utils/user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const HeaderNav = () => {
    const router = useRouter();
    const user = getUser();

    const handleLogout = async () => {
        const toastId = toast.loading("Logging out...");
        try {
            await userLogout();
            router.refresh();
            toast.success("Logged out successfully", { id: toastId });
        } catch (error: any) {
            toast.error(error.message || "Something went wrong", {
                id: toastId,
            });
        }
    };

    return (
        <nav className="flex items-center gap-3">
            {user ? (
                <>
                    <Link
                        href={`/${user.role.toLowerCase()}/dashboard`}
                        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
                    >
                        Dashboard
                    </Link>
                    {user.role === "PATIENT" && (
                        <Link
                            href="/patient/appointments"
                            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
                        >
                            My Appointments
                        </Link>
                    )}
                    <button
                        onClick={handleLogout}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <Link
                        href="/login"
                        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Register
                    </Link>
                </>
            )}
        </nav>
    );
};

export default HeaderNav;
