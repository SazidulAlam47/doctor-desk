import Container from '../Container';

const Footer = () => {
    return (
        <Container asChild>
            <footer className="py-10 text-center text-xs text-gray-500">
                &copy; {new Date().getFullYear()} DoctorDesk. All rights
                reserved.
            </footer>
        </Container>
    );
};

export default Footer;
