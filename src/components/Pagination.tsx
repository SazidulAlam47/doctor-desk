import { cn } from '@/utils/cn';
import { SetStateAction, Dispatch } from 'react';

type PaginationProps = {
    currentPage: number;
    totalPage: number;
    setPage: Dispatch<SetStateAction<number>>;
};

const Pagination = ({ currentPage, totalPage, setPage }: PaginationProps) => {
    return (
        <div className="flex items-center justify-center gap-2 my-8">
            {Array(totalPage)
                .fill(null)
                .map((_, index) => (
                    <button
                        key={index}
                        className={cn(
                            'size-8 rounded-xl font-medium text-sm transition-all duration-300 ease-out transform hover:scale-105 active:scale-95 shadow-sm',
                            {
                                'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30':
                                    index + 1 === currentPage,
                                'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-gray-200 hover:border-gray-300':
                                    index + 1 !== currentPage,
                            },
                        )}
                        onClick={() => setPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
        </div>
    );
};

export default Pagination;
