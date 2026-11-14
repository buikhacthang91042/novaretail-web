type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
};
export function Pagination({
  currentPage,
  onPageChange,
  totalPages,
  disabled = false,
}: Props) {
  if (totalPages <= 0) {
    return null;
  }

  const startPage = Math.max(2, currentPage - 1);
  const endPage = Math.min(totalPages - 1, currentPage + 1);
  const middlePage: number[] = [];
  for (let page = startPage; page <= endPage; page++) {
    middlePage.push(page);
  }

  const showLeftDots = startPage > 2;
  const showRightDots = endPage < totalPages - 1;

  const renderPage = (page: number) => (
    <button
      key={page}
      aria-current={currentPage === page ? "page" : undefined}
      type="button"
      disabled={disabled}
      onClick={() => onPageChange(page)}
      className={`px-3 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed ${
        currentPage === page
          ? "bg-blue-500 text-white border-blue-500 "
          : "bg-white text-gray-700 hover:bg-gray-100"
      } `}
    >
      {page}
    </button>
  );
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };
  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };
  return (
    <nav aria-label="Pagination">
      <div className="grid grid-cols-3">
        <div className="text-gray-400">
          Page: {currentPage} / {totalPages}
        </div>
        <div className="flex items-center gap-2 justify-center">
          {renderPage(1)}

          {showLeftDots && <span>...</span>}

          {middlePage.map((page) => renderPage(page))}

          {showRightDots && <span>...</span>}

          {totalPages > 1 && renderPage(totalPages)}
        </div>
        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentPage === 1 || disabled}
            className="px-3 py-1 rounded-lg border border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={currentPage === totalPages || disabled}
            className="px-3 py-1 border-gray-400 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </nav>
  );
}
