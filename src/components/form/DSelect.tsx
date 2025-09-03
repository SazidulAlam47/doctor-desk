import { useController, useFormContext } from 'react-hook-form';
import DFormError from './DFormError';
import { cn } from '@/utils/cn';

export type SelectOptions = { value: string; label: string }[];

type DSelectProps = {
    label: string;
    name: string;
    placeholder?: string;
    disabled?: boolean;
    options: SelectOptions;
};

const DSelect = ({
    label,
    name,
    placeholder = 'Select an option',
    disabled = false,
    options,
}: DSelectProps) => {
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
            <select
                {...field}
                className={cn(
                    'mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600',
                    { 'ring-1 ring-red-600': error },
                )}
                disabled={disabled}
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <DFormError error={error} />
        </div>
    );
};

export default DSelect;
