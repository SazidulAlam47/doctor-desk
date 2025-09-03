import { cn } from '@/utils/cn';

type TVariant = 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'default';

interface ChipProps {
    label: string;
    variant?: TVariant;
    className?: string;
}

const Chip = ({ label, variant = 'default', className }: ChipProps) => {
    return (
        <span
            className={cn(
                'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                {
                    'bg-blue-100 text-blue-800': variant === 'blue',
                    'bg-green-100 text-green-800': variant === 'green',
                    'bg-red-100 text-red-800': variant === 'red',
                    'bg-yellow-100 text-yellow-800': variant === 'yellow',
                    'bg-gray-100 text-gray-800':
                        variant === 'gray' || variant === 'default',
                },
                className,
            )}
        >
            {label}
        </span>
    );
};

export default Chip;
