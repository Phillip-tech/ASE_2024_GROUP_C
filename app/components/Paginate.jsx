// app/components/Paginate.js
"use client"
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const RECIPES_PER_PAGE = 50; // Recipes per page
const totalRecipes = 150000;

const Paginate = ({ skip = 0 }) => {
  const [searchPage, setSearchPage] = useState('');

  const numericSkip = Number(skip) || 0;
  const currentPage = Math.floor(numericSkip / RECIPES_PER_PAGE) + 1;
  const totalPages = Math.ceil(totalRecipes / RECIPES_PER_PAGE);

  const getVisiblePages = () => {
    if (!totalRecipes) return [1];

    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      const newSkip = (page - 1) * RECIPES_PER_PAGE;
      const params = new URLSearchParams(window.location.search);
      params.set('skip', newSkip.toString());
      window.location.href = `/all?${params.toString()}`;
    }
  };

  const handleNext = () => {
    handlePageChange(currentPage + 1);
  };

  const handlePrevious = () => {
    handlePageChange(currentPage - 1);
  };

  const handleJumpToPage = (e) => {
    e.preventDefault();
    const page = parseInt(searchPage, 10);
    if (page >= 1 && page <= totalPages) {
      handlePageChange(page);
      setSearchPage('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Recipe Range Display */}
      <div className="text-center mb-4 text-gray-600">
        Showing recipes {numericSkip + 1} - {Math.min(numericSkip + RECIPES_PER_PAGE, totalRecipes)} of {totalRecipes}
      </div>

      <div className="flex flex-col items-center gap-4">
        {/* Pagination Controls */}
        <div className="flex items-center justify-center gap-1">
          {/* First Page */}
          <button
            type="button"
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
            aria-label="First page"
          >
            <ChevronsLeft className="w-5 h-5" />
          </button>

          {/* Previous Page */}
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {getVisiblePages().map((page, index) => (
              <React.Fragment key={index}>
                {page === '...' ? (
                  <span className="px-3 py-2">...</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 rounded-lg cursor-pointer ${
                      currentPage === page
                        ? 'bg-green-600 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Next Page */}
          <button
            type="button"
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Last Page */}
          <button
            type="button"
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
            aria-label="Last page"
          >
            <ChevronsRight className="w-5 h-5" />
          </button>
        </div>

        {/* Jump to Page Form */}
        <form onSubmit={handleJumpToPage} className="flex items-center gap-2 mt-4">
          <input
            type="number"
            value={searchPage}
            onChange={(e) => setSearchPage(e.target.value)}
            min="1"
            max={totalPages}
            placeholder="Page #"
            className="w-25 px-2 py-1 border rounded-lg"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>
    </div>
  );
};

export default Paginate;
