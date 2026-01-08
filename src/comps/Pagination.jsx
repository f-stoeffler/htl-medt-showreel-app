
export function PaginationComponent ({
  currentPage,
  setCurrentPage,
  filteredProjects,
  totalPages,
  projectsPerPage
}) {
return (
  <div className="pagination grid grid-cols-2 gap-3 mt-4 text-indigo-600 lg:mx-0 mx-2.5">
    <button
      className="disabled:backdrop-blur-xl disabled:bg-gray-100/70 bg-gray-200 hover:shadow-md hover:disabled:shadow-none hover:bg-white disabled:hover:bg-gray-100/70 transition-all text-indigo-600 rounded-full"
      onClick={() => setCurrentPage(currentPage - 1)}
      disabled={currentPage === 1}>
      <i className="bi bi-chevron-left"></i>
    </button>
    <button
      className="disabled:backdrop-blur-xl disabled:bg-gray-100/70 bg-gray-200 hover:shadow-md hover:disabled:shadow-none hover:bg-white disabled:hover:bg-gray-100/70 transition-all text-indigo-600 rounded-full"
      onClick={() => setCurrentPage(currentPage + 1)}
      disabled={
        1 === Math.ceil(totalPages / currentPage)
      }>
      <i className="bi bi-chevron-right"></i>
    </button>
  </div>
)};
