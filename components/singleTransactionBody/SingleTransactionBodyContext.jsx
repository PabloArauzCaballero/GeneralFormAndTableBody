import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import consume from "../../scripts/API Consume/GeneralPromise";

const SingleTransactionBodyContext = createContext(null);

function normalizeValue(value){
    if (value === null || value === undefined) return "";
    return String(value).trim();
};

function areRowsEqual(prevRow = {}, nextRow = {}){
    const keys = new Set([
        ...Object.keys(prevRow),
        ...Object.keys(nextRow),
    ]);
    
    for (const key of keys) {
        if (normalizeValue(prevRow[key]) !== normalizeValue(nextRow[key])) {
            return false;
        }
    }

    return true;
};


function hasChanged(newFormData = {}, formData = {}) {
    const newKeys = Object.keys(newFormData);
    const currentKeys = Object.keys(formData);

    if (newKeys.length !== currentKeys.length) {
        return true;
    }

    for (const key of newKeys) {
        const newValue = newFormData[key] ?? "";
        const currentValue = formData[key] ?? "";

        if (String(newValue).trim() !== String(currentValue).trim()) {
            return true;
        }
    }

    return false;
}

function normalizeRows(result) {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    return [];
}

function normalizeTotal(result, rows) {
    if (Number.isFinite(result?.total)) return Number(result.total);
    if (Number.isFinite(result?.count)) return Number(result.count);
    return rows.length;
}

function buildFieldsFromRows(rows = [], fallbackFields = []) {
    if (!rows.length) return fallbackFields;

    return Object.keys(rows[0]).map((key) => ({
        name: key,
        label: key,
    }));
}

export function SingleTransactionBodyProvider({
    children,
    endpoint,
    formFields = [],
    initialTableFields = [],
    initialTableData = [],
    initialFilterData = {},
    pageSize = 10,
    onRefreshExternal,
    onFilterExternal,
    isSingle = true,
}) {
    const [tableFields, setTableFields] = useState(initialTableFields);
    const [tableData, setTableData] = useState(initialTableData);
    const [formData, setFormData] = useState({});
    const [formDataBatch, setFormDataBatch] = useState([]);
    const [filterData, setFilterData] = useState(initialFilterData);
    const [modalState, setModalState] = useState({
        show: false,
        type: "success",
        title: "",
        message: "",
    });
    const [isEdit, setIsEdit] = useState(false);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        offset: 0,
        limit: pageSize,
        total: initialTableData.length,
    });
    const [isSingleBody, ] = useState(isSingle);
    const [isFormDataChanged, setIsFormDataChagned] = useState(false);
    const [isFormDataBatchChanged, setIsFormDataBatchChanged] = useState(false);

    const didInitialFetchRef = useRef(false);
    const skipNextPaginationFetchRef = useRef(false);

    const syncTableResult = useCallback((result, explicitFields) => {
        const rows = normalizeRows(result);
        const total = normalizeTotal(result, rows);

        setTableData(rows);
        setTableFields((prev) => explicitFields ?? buildFieldsFromRows(rows, prev));
        setPagination((prev) => ({ ...prev, total }));

        return rows;
    }, []);

    const replaceTableForm = useCallback((currentBatch) => {
        setFormData({});
        setFormDataBatch(currentBatch);
        setIsFormDataChagned(false);
        setIsFormDataBatchChanged(false);
    }, []);


    const replaceTableState = useCallback(({ rows = [], fields, total } = {}) => {
        const normalizedRows = Array.isArray(rows) ? rows : [];
        const resolvedTotal = Number.isFinite(total) ? Number(total) : normalizedRows.length;

        setTableData(normalizedRows);
        setTableFields((prev) => fields ?? buildFieldsFromRows(normalizedRows, prev));
        setPagination((prev) => ({
            ...prev,
            total: resolvedTotal,
        }));

        return normalizedRows;
    }, []);

    const updateFormField = useCallback((fieldName, value) => {
        setFormData((prev) => ({
            ...prev,
            [fieldName]: value,
        }));
    }, []);

    const updateFormDataBatch = useCallback((row) => {
        setFormDataBatch((prev) => [...prev, row]);
        setIsFormDataBatchChanged(true);
    }, []);

    const updateCurrentFormDataBatchSingle = useCallback((index) => {
        setFormData(formDataBatch[index] ?? {});
        setFormDataBatch((prev) => prev.filter((_, i) => i !== index));
        setIsFormDataChagned(true);
        setIsFormDataBatchChanged(true);
    }, [formDataBatch]);


    const delRowFormDataBatch = useCallback((index) => {
        setFormData({});
        setFormDataBatch((prev) => prev.filter((_, i) => i !== index));
        setIsFormDataChagned(false);
        setIsFormDataBatchChanged(true);
    }, []);

    const updateFilterField = useCallback((fieldName, value) => {
        setFilterData((prev) => ({
            ...prev,
            [fieldName]: value,
        }));
    }, []);

    const clearFormData = useCallback(() => {
        setFormData({});
        setIsFormDataChagned(false);
    }, []);

    const clearFormDataBatch = useCallback(() => {
        setFormDataBatch([]);
        setIsFormDataBatchChanged(false);
    }, []);

    const reloadForm = useCallback((nextFormData = {}) => {
        setFormData(nextFormData || {});
        setIsFormDataChagned(false);
    }, []);

    const openModal = useCallback((type, title, message) => {
        setModalState({
            show: true,
            type,
            title,
            message,
        });
    }, []);

    const closeModal = useCallback(() => {
        setModalState((prev) => ({ ...prev, show: false }));
    }, []);

    const disableFormDataButton = useCallback((newFormData) =>{
        setIsFormDataChagned(hasChanged(newFormData, formData));
    }, [formData]);

    const disableFormDataBatchButton = useCallback((newFormDataBatch = []) => {
        const nextBatch = Array.isArray(newFormDataBatch) ? newFormDataBatch : [];
        let isChanged = false;

        if (formDataBatch.length !== nextBatch.length) {
            isChanged = true;
        } else {
            for (let i = 0; i < formDataBatch.length; i++) {
                if (!areRowsEqual(formDataBatch[i], nextBatch[i])) {
                    isChanged = true;
                    break;
                }
            }
        }

        setIsFormDataBatchChanged(isChanged);

        return isChanged;
    }, [formDataBatch]);

    const executeExternalOrInternalFetch = useCallback(async ({
        nextOffset,
        nextLimit,
        nextFilters,
        trigger,
        event,
    }) => {
        const externalHandler =
            trigger === "filter"
                ? onFilterExternal
                : onRefreshExternal;

        if (typeof externalHandler === "function") {
            try {
                const externalResult = await externalHandler({
                    event,
                    endpoint,
                    offset: nextOffset,
                    limit: nextLimit,
                    filters: nextFilters,
                    trigger,
                });

                if (externalResult !== undefined && externalResult !== null) {
                    return externalResult;
                }
            } catch (externalError) {
                console.warn("External table callback failed. Falling back to internal GET.", externalError);
            }
        }

        return consume(endpoint, "GET", {}, [], {
            ...nextFilters,
            offset: nextOffset,
            limit: nextLimit,
        });
    }, [endpoint, onFilterExternal, onRefreshExternal]);

    const fetchTable = useCallback(async ({
        trigger = "auto",
        event = null,
        offset,
        limit,
        filters,
    } = {}) => {
        const nextOffset = Number.isFinite(offset) ? offset : pagination.offset;
        const nextLimit = Number.isFinite(limit) ? limit : pagination.limit;
        const nextFilters = filters ?? filterData;

        if (!endpoint) return [];

        setLoading(true);
        setError(null);

        try {
            const result = await executeExternalOrInternalFetch({
                nextOffset,
                nextLimit,
                nextFilters,
                trigger,
                event,
            });

            const rows = syncTableResult(result);
            return rows;
        } catch (fetchError) {
            const message = fetchError?.message || "No se pudo cargar la tabla.";
            setError(message);
            throw fetchError;
        } finally {
            setLoading(false);
        }
    }, [endpoint, executeExternalOrInternalFetch, filterData, pagination.limit, pagination.offset, syncTableResult]);

    const reloadTable = useCallback(async () => {
        return fetchTable({ trigger: "refresh" });
    }, [fetchTable]);

    const applyFilters = useCallback(async (event) => {
        event?.preventDefault?.();

        const nextOffset = 0;
        if (pagination.offset !== nextOffset) {
            skipNextPaginationFetchRef.current = true;
            setPagination((prev) => ({ ...prev, offset: nextOffset }));
        }

         return fetchTable({
            trigger: "filter",
            event,
            offset: nextOffset,
            filters: filterData,
        });
    }, [fetchTable, filterData, pagination.offset]);

    const changePage = useCallback((nextPage) => {
        const safePage = Math.max(1, Number(nextPage) || 1);
        const nextOffset = (safePage - 1) * pagination.limit;
        setPagination((prev) => ({ ...prev, offset: nextOffset }));
    }, [pagination.limit]);

    const changeOffset = useCallback((nextOffset) => {
        setPagination((prev) => ({
            ...prev,
            offset: Math.max(0, Number(nextOffset) || 0),
        }));
    }, []);

    const changeLimit = useCallback((nextLimit) => {
        const safeLimit = Math.max(1, Number(nextLimit) || pageSize);
        setPagination((prev) => ({
            ...prev,
            limit: safeLimit,
            offset: 0,
        }));
    }, [pageSize]);

    const currentPage = Math.floor(pagination.offset / pagination.limit) + 1;
    const totalPages = Math.max(1, Math.ceil((pagination.total || 0) / pagination.limit));

    const hasPrevPage = currentPage > 1;
    const hasNextPage = currentPage < totalPages;

    const goToPrevPage = useCallback(() => {
        if (!hasPrevPage) return;
        changeOffset(pagination.offset - pagination.limit);
    }, [changeOffset, hasPrevPage, pagination.limit, pagination.offset]);

    const goToNextPage = useCallback(() => {
        if (!hasNextPage) return;
        changeOffset(pagination.offset + pagination.limit);
    }, [changeOffset, hasNextPage, pagination.limit, pagination.offset]);


    const cleanAllFormData = useCallback(() =>{
        setFormData({});
        setFormDataBatch([]);
        setIsFormDataChagned(false);
        setIsFormDataBatchChanged(false);
        setIsEdit(false);
    }, [])

    useEffect(() => {
        if (!endpoint) return;

        if (!didInitialFetchRef.current) {
            didInitialFetchRef.current = true;
            fetchTable({ trigger: "auto" }).catch(() => {});
            return;
        }

        if (skipNextPaginationFetchRef.current) {
            skipNextPaginationFetchRef.current = false;
            return;
        }

        fetchTable({ trigger: "pagination" }).catch(() => {});
    }, [endpoint, pagination.offset, pagination.limit, fetchTable]);

    const contextValue = useMemo(() => ({
        endpoint,
        tableFields,
        tableData,
        setTableFields,
        setTableData,
        formData,
        setFormData,
        formDataBatch,
        updateFormDataBatch,
        delRowFormDataBatch,
        updateFormField,
        updateCurrentFormDataBatchSingle,
        clearFormData,
        clearFormDataBatch,
        reloadForm,
        filterData,
        setFilterData,
        updateFilterField,
        loading,
        error,
        reloadTable,
        applyFilters,
        fetchTable,
        syncTableResult,
        replaceTableState,
        modalState,
        openModal,
        closeModal,
        formFields,
        pagination,
        currentPage,
        totalPages,
        hasPrevPage,
        hasNextPage,
        changePage,
        changeOffset,
        changeLimit,
        goToPrevPage,
        goToNextPage,
        isSingleBody,
        replaceTableForm,
        isFormDataChanged, 
        setIsFormDataChagned,
        isFormDataBatchChanged, 
        setIsFormDataBatchChanged,
        disableFormDataButton,
        disableFormDataBatchButton,
        isEdit,
        setIsEdit,
        cleanAllFormData,
    }), [
        endpoint,
        tableFields,
        tableData,
        formData,
        updateFormField,
        formDataBatch,
        updateFormDataBatch,
        delRowFormDataBatch,
        updateCurrentFormDataBatchSingle,
        clearFormData,
        clearFormDataBatch,
        reloadForm,
        filterData,
        updateFilterField,
        loading,
        error,
        reloadTable,
        applyFilters,
        fetchTable,
        syncTableResult,
        replaceTableState,
        modalState,
        openModal,
        closeModal,
        formFields,
        pagination,
        currentPage,
        totalPages,
        hasPrevPage,
        hasNextPage,
        changePage,
        changeOffset,
        changeLimit,
        goToPrevPage,
        goToNextPage,
        isSingleBody,
        replaceTableForm,
        isFormDataChanged, 
        setIsFormDataChagned,
        isFormDataBatchChanged, 
        setIsFormDataBatchChanged,
        disableFormDataButton,
        disableFormDataBatchButton,
        isEdit,
        setIsEdit,
        cleanAllFormData,
    ]);

    return (
        <SingleTransactionBodyContext.Provider value={contextValue}>
            {children}
        </SingleTransactionBodyContext.Provider>
    );
}

export function useSingleTransactionBodyContext() {
    return useContext(SingleTransactionBodyContext);
}
