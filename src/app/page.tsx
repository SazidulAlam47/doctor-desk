// app/page.tsx or pages/index.tsx
// Minimal landing for the Doctor Appointment app

import CardSection from "./components/HomePage/CardSection";
import HeroSection from "./components/HomePage/HeroSection";

const HomePage = () => {
    return (
        <>
            <HeroSection />
            <CardSection />
        </>
    );
};

export default HomePage;
