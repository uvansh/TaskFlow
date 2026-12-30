interface PaginationProps { 
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

function Pagination({ page, totalPages, onPageChange }: PaginationProps) { 

    if (totalPages === 0) { 
        return null;
    }

    return (
        <div className="flex justify-center items-center gap-4 mt-6">

            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 0}
                className="border border-slate-300 bg-white px-4 py-2 rounded-lg hover:bg-slate-100 disabled:opacity-40"
            >
                Previous
            </button>

            <span className="text-sm font-medium text-slate-700">
                Page {page + 1} of {totalPages}
            </span>

            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages - 1}
                className="border border-slate-300 bg-white px-4 py-2 rounded-lg hover:bg-slate-100 disabled:opacity-40"
            >
                Next
            </button>

        </div>
    );
}

export default Pagination;