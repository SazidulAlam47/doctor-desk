type SingleCardProps = {
    title: string;
    description: string;
};

const SingleCard = ({ title, description }: SingleCardProps) => {
    return (
        <div className="rounded-lg border bg-white p-4">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
        </div>
    );
};

export default SingleCard;
