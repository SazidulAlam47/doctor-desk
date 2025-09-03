import { FieldError } from 'react-hook-form';

const DFormError = ({ error }: { error?: FieldError }) => {
    return (
        <>
            {error && (
                <p className="mt-1 text-xs text-red-600">{error.message}</p>
            )}
        </>
    );
};

export default DFormError;
