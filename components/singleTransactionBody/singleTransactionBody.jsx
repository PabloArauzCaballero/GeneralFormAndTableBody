import { SingleTransactionBodyProvider } from "./SingleTransactionBodyContext";
import SingleTransactionBodyContent from "./SingleTransactionBodyContent";

export default function SingleTransactionBody({
    linkMap,
    pageName,
    action,
    formFields,
    formName,
    onClickActionName,
    hiddenFields,
    onChangeTextFieldsMap,
    schemaMap,
    tableName,
    tableFields,
    data,
    filterFields,
    filterMapHiddenFields,
    tableOnChangeTextFieldsMap,
    endpoint,
    filterSchemaMap,
    onRefresh,
    onFilter,
    pageSize = 10,
    description,
    isSingle,
}) {
    return (
        <SingleTransactionBodyProvider
            endpoint={endpoint}
            initialTableFields={tableFields}
            initialTableData={data}
            onRefreshExternal={onRefresh}
            onFilterExternal={onFilter}
            pageSize={pageSize}
            isSingle={isSingle}
        >
            <SingleTransactionBodyContent
                linkMap={linkMap}
                pageName={pageName}
                action={action}
                formFields={formFields}
                formName={formName}
                onClickActionName={onClickActionName}
                hiddenFields={hiddenFields}
                onChangeTextFieldsMap={onChangeTextFieldsMap}
                schemaMap={schemaMap}
                tableName={tableName}
                filterFields={filterFields}
                filterMapHiddenFields={filterMapHiddenFields}
                tableOnChangeTextFieldsMap={tableOnChangeTextFieldsMap}
                endpoint={endpoint}
                filterSchemaMap={filterSchemaMap}
                description={description}
            />
        </SingleTransactionBodyProvider>
    );
}
