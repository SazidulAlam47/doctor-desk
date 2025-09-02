import { Dispatch, FormEvent, SetStateAction } from "react";
import { CiSearch } from "react-icons/ci";

type TableSearchProps = {
    setSearch: Dispatch<SetStateAction<string>>;
    setPage: Dispatch<SetStateAction<number>>;
};

const TableSearch = ({ setSearch, setPage }: TableSearchProps) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const value = (data.get("search") ?? "").toString().trim();
        setSearch(value);
        setPage(1);
    };
    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md">
            <input
                name="search"
                type="text"
                placeholder="Search..."
                className="w-full py-1 px-5 pr-12 text-gray-700 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 placeholder:text-gray-400"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                <CiSearch className="size-5" />
            </button>
        </form>
    );
};

export default TableSearch;
