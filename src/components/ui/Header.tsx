import Link from "next/link";
import Container from "../Container";
import Image from "next/image";
import logo from "@/assets/logo.png";

const Header = () => {
    return (
        <Container asChild>
            <header className="py-6 flex items-center justify-between">
                <div>
                    <Link href="/">
                        <Image
                            src={logo}
                            alt="DoctorDesk"
                            width={500}
                            height={500}
                            className="w-14"
                        />
                    </Link>
                </div>

                <nav className="flex items-center gap-3">
                    <Link
                        href="/login"
                        className="text-sm text-gray-700 hover:text-gray-900"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Register
                    </Link>
                </nav>
            </header>
        </Container>
    );
};

export default Header;
