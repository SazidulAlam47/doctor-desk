import { SelectOptions } from "@/components/form/DSelect";
import { useGetAllSpecializationsQuery } from "@/redux/api/specializationApi";
import { Dispatch, SetStateAction } from "react";

type SpecializationSelectProps = {
    setSpecialization: Dispatch<SetStateAction<string>>;
};

const SpecializationSelect = ({
    setSpecialization,
}: SpecializationSelectProps) => {
    const { data: specializations, isLoading } =
        useGetAllSpecializationsQuery(undefined);

    const specializationOptions: SelectOptions =
        specializations?.map((spec) => ({
            value: spec,
            label: spec,
        })) || [];
    return (
        <select
            className="rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            disabled={isLoading}
            onChange={(e) => setSpecialization(e.target.value)}
        >
            <option value="" selected>
                All Specialization
            </option>
            {specializationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default SpecializationSelect;
