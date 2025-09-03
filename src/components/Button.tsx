import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

type ButtonProps = {
    type?: 'submit' | 'reset' | 'button';
    className?: string;
    children: ReactNode;
    disabled?: boolean;
    onClick?: () => void;
};

const Button = ({
    type,
    className,
    children,
    disabled = false,
    onClick,
}: ButtonProps) => {
    return (
        <button
            type={type}
            className={cn(
                'w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60',
                className,
            )}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default Button;
