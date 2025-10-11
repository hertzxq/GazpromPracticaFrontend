import React from 'react';

interface PaginationProps {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100]
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const goTo = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (next !== currentPage) onPageChange(next);
  };

  // Формируем компактный набор кнопок страниц: 1, ..., p-1, p, p+1, ..., last
  const getPageButtons = () => {
    const pages: (number | string)[] = [];
    const windowSize = 1; // показываем соседние страницы

    const push = (val: number | string) => {
      if (pages[pages.length - 1] !== val) pages.push(val);
    };

    push(1);

    let start = Math.max(2, currentPage - windowSize);
    let end = Math.min(totalPages - 1, currentPage + windowSize);

    if (start > 2) push('...');
    for (let p = start; p <= end; p++) push(p);
    if (end < totalPages - 1) push('...');

    if (totalPages > 1) push(totalPages);

    return pages;
  };

  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-gray-700">
        Показано {(totalItems === 0) ? 0 : ((currentPage - 1) * pageSize + 1)}–{Math.min(currentPage * pageSize, totalItems)} из {totalItems} записей
      </div>

      <div className="flex items-center space-x-3">
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
            className="px-2 py-1 border border-gray-300 rounded-md text-sm"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}/стр</option>
            ))}
          </select>
        )}

        <div className="flex space-x-1">
          <button
            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            disabled={!canPrev}
            onClick={() => goTo(currentPage - 1)}
          >
            Предыдущая
          </button>

          {getPageButtons().map((p, idx) =>
            typeof p === 'number' ? (
              <button
                key={`${p}-${idx}`}
                className={`px-3 py-2 rounded-lg ${p === currentPage ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}
                onClick={() => goTo(p)}
              >
                {p}
              </button>
            ) : (
              <span key={`${p}-${idx}`} className="px-2 text-gray-500">{p}</span>
            )
          )}

          <button
            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            disabled={!canNext}
            onClick={() => goTo(currentPage + 1)}
          >
            Следующая
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;


