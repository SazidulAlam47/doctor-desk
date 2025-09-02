import { SelectOptions } from "@/components/form/DSelect";
import { useGetAllSpecializationsQuery } from "@/redux/api/specializationApi";
import { Dispatch, SetStateAction, ChangeEvent } from "react";

type SpecializationSelectProps = {
    setSpecialization: Dispatch<SetStateAction<string>>;
    setPage: Dispatch<SetStateAction<number>>;
};

const SpecializationSelect = ({
    setSpecialization,
    setPage,
}: SpecializationSelectProps) => {
    const { data: specializations, isLoading } =
        useGetAllSpecializationsQuery(undefined);

    const specializationOptions: SelectOptions =
        specializations?.map((spec) => ({
            value: spec,
            label: spec,
        })) || [];

    const handelSelect = (e: ChangeEvent<HTMLSelectElement>) => {
        setSpecialization(e.target.value);
        setPage(1);
    };

    return (
        <select
            className="rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            disabled={isLoading}
            onChange={handelSelect}
            defaultValue=""
        >
            <option value="">All Specialization</option>
            {specializationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default SpecializationSelect;
