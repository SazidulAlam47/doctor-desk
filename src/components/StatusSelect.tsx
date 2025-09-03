import { SelectOptions } from '@/components/form/DSelect';
import { statusOptions } from '@/constants/appointment.constant';
import { Dispatch, SetStateAction, ChangeEvent } from 'react';

type StatusSelectProps = {
    setStatus: Dispatch<SetStateAction<string>>;
    setPage: Dispatch<SetStateAction<number>>;
};

const StatusSelect = ({ setStatus, setPage }: StatusSelectProps) => {
    const handelSelect = (e: ChangeEvent<HTMLSelectElement>) => {
        setStatus(e.target.value);
        setPage(1);
    };

    return (
        <select
            className="rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            onChange={handelSelect}
            defaultValue=""
        >
            <option value="">All Appointments</option>
            {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default StatusSelect;
