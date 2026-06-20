import GeneralTable from "../table/GeneralTable";
import GeneralForm from "../form/GeneralForm";
import GeneralNav from "../navigation/GeneralNav";
import createBodyOnSentAdapter from "./onSentFormAdapter";
import createFormSubmitAdapter from "../form/onSentAdapter";
import TransactionModal from "../modals/TransactionModal";
import { useSingleTransactionBodyContext } from "./SingleTransactionBodyContext";

export default function SingleTransactionBodyContent({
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
    filterFields,
    filterMapHiddenFields,
    tableOnChangeTextFieldsMap,
    endpoint,
    filterSchemaMap,
    description,
}) {
    const {
        formData,
        formDataBatch,
        clearFormData,
        clearFormDataBatch,
        reloadTable,
        openModal,
        error,
        isSingleBody,
    } = useSingleTransactionBodyContext();

    const handleSubmit = createBodyOnSentAdapter({
        formSubmitAdapter: async (event) => {
            const submitAdapter = createFormSubmitAdapter({
                endpoint,
                schema: schemaMap?.schema,
                globalCallback: schemaMap?.globalCallback,
                currentData: formData,
                currentBatch: formDataBatch,
                isSingle: isSingleBody,
                userId: 999,
            });

            return submitAdapter(event);
        },
        reloadTable: async () => {
            await reloadTable?.();
        },
        clearFormData,
        clearCurrentData: isSingleBody ? undefined : clearFormDataBatch,
        openModal,
    });

    return (
        <div>
            <GeneralNav linkMap={linkMap} pageName={pageName} />

            <main className="body-content">
                {error ? (
                    <div className="ui-inline-alert" role="alert">
                        {error}
                    </div>
                ) : null}

                <GeneralForm
                    endpoint={endpoint}
                    action={action}
                    fields={formFields}
                    formName={formName}
                    onClick={handleSubmit}
                    onClickActionName={onClickActionName}
                    hiddenFields={hiddenFields}
                    onChangeTextFieldsMap={onChangeTextFieldsMap}
                    schemaMap={schemaMap}
                    currentData={formData}
                    isSingle={isSingleBody}
                />

                <GeneralTable
                    name={tableName}
                    filterFields={filterFields}
                    filterMapHiddenFields={filterMapHiddenFields}
                    onChangeTextFields={tableOnChangeTextFieldsMap}
                    endpoint={endpoint}
                    schemaMap={filterSchemaMap}
                    description={description}
                    isSingle={isSingleBody}
                />

                <TransactionModal />
            </main>
        </div>
    );
}
