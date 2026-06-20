import { createContext, useContext, useMemo } from "react";
import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";

const TableContext = createContext(null);

export function TableProvider({ children }) {
    const bodyContext = useSingleTransactionBodyContext();

    const value = useMemo(() => ({
        currentFields: bodyContext?.tableFields ?? [],
        currentData: bodyContext?.tableData ?? [],
        loading: bodyContext?.loading ?? false,
        error: bodyContext?.error ?? null,
        pagination: bodyContext?.pagination,
        currentPage: bodyContext?.currentPage ?? 1,
        totalPages: bodyContext?.totalPages ?? 1,
        hasPrevPage: bodyContext?.hasPrevPage ?? false,
        hasNextPage: bodyContext?.hasNextPage ?? false,
        changePage: bodyContext?.changePage,
        goToPrevPage: bodyContext?.goToPrevPage,
        goToNextPage: bodyContext?.goToNextPage,
        handleChangeReaction: (fieldsArg = [], dataArg = []) => {
            bodyContext?.replaceTableState?.({
                fields: Array.isArray(fieldsArg) ? fieldsArg : [],
                rows: Array.isArray(dataArg) ? dataArg : [],
                total: Array.isArray(dataArg) ? dataArg.length : 0,
            });
        },
    }), [bodyContext]);

    return (
        <TableContext.Provider value={value}>
            {children}
        </TableContext.Provider>
    );
}

export const UseTableContext = () => {
    const context = useContext(TableContext);

    if (!context) {
        throw new Error("UseTableContext debe usarse dentro de TableProvider");
    }

    return context;
};
