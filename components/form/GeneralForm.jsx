import { FormProvider } from "./FormContext";
import InnerForm from "./InnerForm";
import FormHeader from "./FormHeader";
import InnerFormBatch from "./InnerFormBatch";

export default function GeneralForm({
    action,
    fields,
    formName,
    onClick,
    onClickActionName,
    hiddenFields,
    onChangeTextFieldsMap,
    schemaMap,
    currentData,
    endpoint,
    isSingle,
}) {
    return (
        <FormProvider
            endpoint={endpoint}
            hiddenFieldsMap={hiddenFields}
            onChangeTextFieldsMap={onChangeTextFieldsMap}
            schemaMap={schemaMap}
            currentData={currentData}
        >
            <div className="ui-form-shell" id="form">
                <div className="container-fluid">
                    <div className="ui-card ui-form-card p-4">
                        <FormHeader formName={formName} />
                        {(isSingle) ? 
                            (<InnerForm
                                action={action}
                                fields={fields}
                                onClick={onClick}
                                onClickActionName={onClickActionName}
                            />) :
                            (<InnerFormBatch
                                action={action}
                                fields={fields}
                                onClick={onClick}
                                onClickActionName={onClickActionName}                                
                            />)
                        }
                    </div>
                </div>
            </div>
        </FormProvider>
    );
}
