import Container from "../Container";
import SingleCard from "./SingleCard";

const CardSection = () => {
    return (
        <Container asChild>
            <section className="py-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Why Choose DoctorDesk?
                    </h2>
                    <p className="text-lg text-gray-600">
                        Experience seamless healthcare management with our
                        comprehensive platform
                    </p>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                    <SingleCard
                        title="Patients"
                        description="Browse doctors, filter by specialization, and book appointments."
                    />
                    <SingleCard
                        title="Doctors"
                        description="View schedules and update appointment statuses in real time."
                    />
                    <SingleCard
                        title="Secure & Fast"
                        description="Modern stack with clean UI and responsive design."
                    />
                </div>
            </section>
        </Container>
    );
};

export default CardSection;
