import { useController, useFormContext } from 'react-hook-form';
import DFormError from './DFormError';
import { cn } from '@/utils/cn';

type THInputProps = {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
};

const DInput = ({
    label,
    name,
    type = 'text',
    placeholder,
    disabled = false,
}: THInputProps) => {
    const { control } = useFormContext();

    const {
        field,
        fieldState: { error },
    } = useController({
        name,
        control,
    });

    return (
        <div>
            <label className="block text-sm font-medium text-gray-800">
                {label}
            </label>
            <input
                {...field}
                type={type}
                className={cn(
                    'mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600',
                    { 'ring-1 ring-red-600': error },
                )}
                placeholder={placeholder}
                disabled={disabled}
            />
            <DFormError error={error} />
        </div>
    );
};

export default DInput;
