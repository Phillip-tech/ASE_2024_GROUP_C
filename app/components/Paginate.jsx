// app/components/Paginate.js
import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const RECIPES_PER_PAGE = 50;
const totalRecipes = 150000;

const Paginate = ({ skip = 0, searchParams = {} }) => {
  const numericSkip = Number(skip) || 0;
  const currentPage = Math.floor(numericSkip / RECIPES_PER_PAGE) + 1;
  const totalPages = Math.ceil(totalRecipes / RECIPES_PER_PAGE);

  const buildPageHref = (page) => {
    const newSkip = (page - 1) * RECIPES_PER_PAGE;
    const params = new URLSearchParams();
    if (searchParams?.search) params.set('search', searchParams.search);
    if (searchParams?.category) params.set('category', searchParams.category);
    if (searchParams?.tags) params.set('tags', searchParams.tags);
    if (searchParams?.numSteps) params.set('numSteps', searchParams.numSteps);
    if (searchParams?.ingredients) params.set('ingredients', searchParams.ingredients);
    if (searchParams?.sortOption) params.set('sortOption', searchParams.sortOption);
    params.set('skip', newSkip.toString());
    return `/all?${params.toString()}`;
  };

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

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="text-center mb-4 text-gray-600">
        Showing recipes {numericSkip + 1} - {Math.min(numericSkip + RECIPES_PER_PAGE, totalRecipes)} of {totalRecipes}
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center justify-center gap-1">
          {/* First Page */}
          {currentPage === 1 ? (
            <span className="p-2 rounded-lg opacity-50"><ChevronsLeft className="w-5 h-5" /></span>
          ) : (
            <a href={buildPageHref(1)} className="p-2 rounded-lg hover:bg-gray-100" aria-label="First page">
              <ChevronsLeft className="w-5 h-5" />
            </a>
          )}

          {/* Previous Page */}
          {currentPage === 1 ? (
            <span className="p-2 rounded-lg opacity-50"><ChevronLeft className="w-5 h-5" /></span>
          ) : (
            <a href={buildPageHref(currentPage - 1)} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Previous page">
              <ChevronLeft className="w-5 h-5" />
            </a>
          )}

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {getVisiblePages().map((page, index) => (
              <React.Fragment key={index}>
                {page === '...' ? (
                  <span className="px-3 py-2">...</span>
                ) : (
                  <a
                    href={buildPageHref(page)}
                    className={`px-3 py-2 rounded-lg ${
                      currentPage === page
                        ? 'bg-green-600 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </a>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Next Page */}
          {currentPage === totalPages ? (
            <span className="p-2 rounded-lg opacity-50"><ChevronRight className="w-5 h-5" /></span>
          ) : (
            <a href={buildPageHref(currentPage + 1)} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Next page">
              <ChevronRight className="w-5 h-5" />
            </a>
          )}

          {/* Last Page */}
          {currentPage === totalPages ? (
            <span className="p-2 rounded-lg opacity-50"><ChevronsRight className="w-5 h-5" /></span>
          ) : (
            <a href={buildPageHref(totalPages)} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Last page">
              <ChevronsRight className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paginate;
