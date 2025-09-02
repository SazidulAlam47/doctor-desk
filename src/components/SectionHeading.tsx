type SectionHeadingProps = {
    title: string;
    description: string;
};

const SectionHeading = ({ title, description }: SectionHeadingProps) => {
    return (
        <div className="mb-6 text-center">
            <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
        </div>
    );
};

export default SectionHeading;
