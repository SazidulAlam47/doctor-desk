import { Dispatch, SetStateAction } from "react";

type DateFilterProps = {
    setDate: Dispatch<SetStateAction<string>>;
};

const DateFilter = ({ setDate }: DateFilterProps) => {
    return (
        <input
            type="date"
            className="rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            onChange={(e) => setDate(e.target.value)}
        />
    );
};

export default DateFilter;
