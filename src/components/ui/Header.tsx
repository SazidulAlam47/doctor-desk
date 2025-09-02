import Link from "next/link";
import Container from "../Container";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { getUser } from "@/utils/user";
import HeaderNav from "./HeaderNav";

const Header = () => {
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
