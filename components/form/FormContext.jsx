import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";

const FormContext = createContext(null);
const EMPTY_OBJECT = Object.freeze({});

export function FormProvider({
    children,
    endpoint,
    hidenFieldsMap,
    hiddenFieldsMap,
    onChangeTextFieldsMap,
    schemaMap,
    currentData,
    mode = "form",
}) {
    const bodyContext = useSingleTransactionBodyContext();

    const hasBodyContext = Boolean(bodyContext);
    const isFilterMode = mode === "filter";

    const filterData = bodyContext?.filterData;
    const formData = bodyContext?.formData;
    const setFilterData = bodyContext?.setFilterData;
    const setFormData = bodyContext?.setFormData;

    const [localData, setLocalData] = useState(() => currentData ?? EMPTY_OBJECT);
    const [currentHiddenFields, setCurrentHiddenFields] = useState([]);

    const resolvedHiddenFieldsMap = useMemo(() => {
        return hiddenFieldsMap ?? hidenFieldsMap ?? EMPTY_OBJECT;
    }, [hiddenFieldsMap, hidenFieldsMap]);

    const resolvedOnChangeTextFieldsMap = useMemo(() => {
        return onChangeTextFieldsMap ?? EMPTY_OBJECT;
    }, [onChangeTextFieldsMap]);

    const resolvedSchemaMap = useMemo(() => {
        return schemaMap ?? EMPTY_OBJECT;
    }, [schemaMap]);

    const handleFieldReaction = useCallback((fieldName, selectedValue) => {
        const reactions = resolvedHiddenFieldsMap[fieldName]?.[selectedValue] ?? [];
        setCurrentHiddenFields(Array.isArray(reactions) ? reactions : []);
    }, [resolvedHiddenFieldsMap]);

    const handleCurrentDataChange = useCallback((next) => {
        const setter = hasBodyContext
            ? (isFilterMode ? setFilterData : setFormData)
            : setLocalData;

        if (!setter) return;

        setter((prev) => {
            const previousValue = prev ?? EMPTY_OBJECT;
            const resolvedNext =
                typeof next === "function"
                    ? next(previousValue)
                    : next;

            return resolvedNext ?? EMPTY_OBJECT;
        });
    }, [hasBodyContext, isFilterMode, setFilterData, setFormData]);

    const resolvedCurrentData = useMemo(() => {
        if (hasBodyContext) {
            return (isFilterMode ? filterData : formData) ?? EMPTY_OBJECT;
        }

        return localData ?? EMPTY_OBJECT;
    }, [hasBodyContext, isFilterMode, filterData, formData, localData]);

    const value = useMemo(() => ({
        endpoint,
        hidenFieldsMap: resolvedHiddenFieldsMap,
        hiddenFieldsMap: resolvedHiddenFieldsMap,
        onChangeTextFieldsMap: resolvedOnChangeTextFieldsMap,
        schemaMap: resolvedSchemaMap,
        currentHiddenFields,
        setCurrentHidenFields: setCurrentHiddenFields,
        setCurrentHiddenFields,
        handleFieldReaction,
        handleCurrentDataChange,
        currentData: resolvedCurrentData,
    }), [
        endpoint,
        resolvedHiddenFieldsMap,
        resolvedOnChangeTextFieldsMap,
        resolvedSchemaMap,
        currentHiddenFields,
        handleFieldReaction,
        handleCurrentDataChange,
        resolvedCurrentData,
    ]);

    return (
        <FormContext.Provider value={value}>
            {children}
        </FormContext.Provider>
    );
}

export const UseFormContext = () => {
    const context = useContext(FormContext);

    if (!context) {
        throw new Error("UseFormContext debe usarse dentro de FormProvider");
    }

    return context;
};