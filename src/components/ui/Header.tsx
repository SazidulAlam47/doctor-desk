import Link from "next/link";
import Container from "../Container";
import Image from "next/image";
import logo from "@/assets/logo.png";
import dynamic from "next/dynamic";

const Header = () => {
    const HeaderNav = dynamic(() => import("./HeaderNav"), {
        ssr: false,
    });
    return (
        <Container asChild>
            <header className="py-6 flex items-center justify-between">
                <Link href="/">
                    <Image
                        src={logo}
                        alt="DoctorDesk"
                        width={500}
                        height={500}
                        className="w-12"
                    />
                </Link>
                <HeaderNav />
            </header>
        </Container>
    );
};

export default Header;
