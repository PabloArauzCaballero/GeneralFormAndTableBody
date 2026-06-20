import { useMemo } from "react";
import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";

function buildPageWindow(currentPage, totalPages, size = 5) {
    const pages = [];
    let start = Math.max(1, currentPage - Math.floor(size / 2));
    let end = Math.min(totalPages, start + size - 1);

    if (end - start + 1 < size) {
        start = Math.max(1, end - size + 1);
    }

    for (let page = start; page <= end; page += 1) {
        pages.push(page);
    }

    return pages;
}

export default function TablePagination() {
    const {
        currentPage,
        totalPages,
        hasPrevPage,
        hasNextPage,
        goToPrevPage,
        goToNextPage,
        changePage,
        pagination,
        loading,
    } = useSingleTransactionBodyContext();

    const pages = useMemo(
        () => buildPageWindow(currentPage, totalPages, 5),
        [currentPage, totalPages]
    );

    return (
        <div className="ui-table-pagination-shell">
            <div className="ui-table-pagination-meta">
                <span className="ui-table-pagination-chip">
                    Página {currentPage} de {totalPages}
                </span>
                <span className="ui-table-pagination-chip ui-table-pagination-chip-soft">
                    Offset: {pagination?.offset ?? 0} · Límite: {pagination?.limit ?? 10}
                </span>
            </div>

            <div className="ui-table-pagination-actions">
                <button
                    type="button"
                    className="btn ui-page-btn"
                    disabled={!hasPrevPage || loading}
                    onClick={goToPrevPage}
                >
                    Anterior
                </button>

                {pages.map((page) => (
                    <button
                        key={page}
                        type="button"
                        className={`btn ui-page-btn ${page === currentPage ? "active" : ""}`}
                        disabled={loading}
                        onClick={() => changePage(page)}
                    >
                        {page}
                    </button>
                ))}

                <button
                    type="button"
                    className="btn ui-page-btn"
                    disabled={!hasNextPage || loading}
                    onClick={goToNextPage}
                >
                    Siguiente
                </button>
            </div>
        </div>
    );
}
