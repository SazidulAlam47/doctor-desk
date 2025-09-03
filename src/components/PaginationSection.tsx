import { TMeta } from "@/types";
import Pagination from "./Pagination";
import { Dispatch, SetStateAction } from "react";

type PaginationSectionProps = {
    meta?: TMeta;
    setPage: Dispatch<SetStateAction<number>>;
    dataName: string;
};

const PaginationSection = ({
    meta,
    setPage,
    dataName,
}: PaginationSectionProps) => {
    return (
        <>
            {meta && (
                <div className="mt-2 flex items-center justify-between">
                    <div className="text-sm text-gray-700">
                        Showing <span className="font-medium">{meta.page}</span>{" "}
                        of{" "}
                        <span className="font-medium">{meta.totalPages}</span>{" "}
                        pages
                    </div>
                    <Pagination
                        currentPage={meta.page}
                        setPage={setPage}
                        totalPage={meta.totalPages}
                    />
                    <div className="text-sm text-gray-700">
                        Total: <span className="font-medium">{meta.total}</span>{" "}
                        {dataName}
                    </div>
                </div>
            )}
        </>
    );
};

export default PaginationSection;
