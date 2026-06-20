import TableBody from "./TableBody";
import TableHeader from "./TableHeader";
import TableNavBar from "./TableNavBar";
import { FormProvider } from "../form/FormContext";
import { TableProvider } from "./TableContext";
import createTableOnSentAdapter from "./onSentAdapter";
import TablePagination from "./TablePagination";

function incrustOnSent(filterFields, onSent) {
    const onChangeTextFields = {};

    for (const field of filterFields) {
        if (field?.typeField === "input") {
            onChangeTextFields[field?.props?.nameField] = onSent;
            onChangeTextFields[field?.props?.idField] = onSent;
        }
    }

    return onChangeTextFields;
}

function GeneralTableContent({
    name,
    filterFields = [],
    filterMapHiddenFields = {},
    onChangeTextFields = {},
    endpoint,
    schemaMap = {},
    description = "Sin descripcion configurada",
    isSingle,
}) {
    const internalOnSent = createTableOnSentAdapter({
        endpoint,
        schema: schemaMap?.schema,
        globalCallback: schemaMap?.globalCallback,
    });

    const onNormChangeTextFields = Object.keys(onChangeTextFields).length
        ? onChangeTextFields
        : incrustOnSent(filterFields, internalOnSent);

    return (
        <section className="ui-table-shell container-fluid py-4">
            <div className="ui-card ui-table-card">
                <div className="card-body p-4">
                    <FormProvider
                        endpoint={endpoint}
                        hiddenFieldsMap={filterMapHiddenFields}
                        onChangeTextFieldsMap={onNormChangeTextFields}
                        schemaMap={schemaMap}
                        mode="filter"
                    >
                        <TableNavBar
                            tableName={name}
                            filterFields={filterFields}
                            description={description}
                        />
                    </FormProvider>

                    <div className="table-responsive ui-table-wrapper">
                        <table className="table table-hover align-middle ui-table">
                            <TableHeader />
                            <TableBody isSingle={isSingle}/>
                        </table>
                    </div>

                    <TablePagination />
                </div>
            </div>
        </section>
    );
}

export default function GeneralTable({
    name,
    filterFields = [],
    filterMapHiddenFields = {},
    onChangeTextFields = {},
    endpoint,
    schemaMap = {},
    description,
    isSingle,
}) {
    return (
        <TableProvider>
            <GeneralTableContent
                name={name}
                filterFields={filterFields}
                filterMapHiddenFields={filterMapHiddenFields}
                onChangeTextFields={onChangeTextFields}
                endpoint={endpoint}
                schemaMap={schemaMap}
                description={description}
                isSingle={isSingle}
            />
        </TableProvider>
    );
}
