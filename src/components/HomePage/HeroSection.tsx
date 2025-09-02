import Link from "next/link";
import Container from "../Container";
import heroImage from "@/assets/hero.png";
import Image from "next/image";

const HeroSection = () => {
    return (
        <Container asChild>
            <section className="py-16 grid grid-cols-1 md:grid-cols-2 items-center">
                <div>
                    <h1 className="max-w-xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Book and manage appointments with ease
                    </h1>
                    <p className="max-w-xl mt-3 text-gray-600">
                        A simple, modern interface for patients and doctors to
                        schedule, track, and update appointments.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                            href="/login"
                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Go to Login
                        </Link>
                        <Link
                            href="/register"
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100"
                        >
                            Create an Account
                        </Link>
                    </div>
                </div>
                <div>
                    <Image
                        src={heroImage}
                        alt="hero image"
                        height={800}
                        width={800}
                        className="w-full"
                    />
                </div>
            </section>
        </Container>
    );
};

export default HeroSection;
