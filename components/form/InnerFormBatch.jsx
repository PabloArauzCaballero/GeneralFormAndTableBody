import Form from "react-bootstrap/Form";
import FormBody from "./FormBody";
import OpenableFields from "./OpenableFields";
import {useSingleTransactionBodyContext} from "../singleTransactionBody/SingleTransactionBodyContext"
import TableFormData from "./TableFormData";
import { UseFormContext } from "./FormContext";


export default function InnerFormBatch({
    action,
    fields,
    onClickActionName,
    typeButton = "submit",
    onClick,
}) {
    const {
        updateFormDataBatch,
        clearFormData,
        isFormDataBatchChanged,
        disableFormDataButton,
        isFormDataChanged,
    } = useSingleTransactionBodyContext();
 
    const { currentHiddenFields } = UseFormContext();
    
    const onChange = (event) => {
        const form = event.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        disableFormDataButton?.(data);
    };

    const onAddRow = (event) =>{
        event?.preventDefault?.();

        const form = event?.target?.form;
        if(!form) return;

        const formData = new window.FormData(form);
        const data = Object.fromEntries(formData.entries());

        updateFormDataBatch(data);
        clearFormData();
    };

    return (
        <Form 
            action={action} 
            onSubmit={onClick}
            onChange={onChange}
            className="ui-general-form"
        >
            <FormBody fields={fields} />
            <OpenableFields />

            <TableFormData fields={[...fields,...currentHiddenFields]}/>          

            <div className="btn-wrapper">
                <button 
                    className="btn ui-btn-primary shadow-sm" 
                    type="button" 
                    onClick={onAddRow}
                    disabled={!isFormDataChanged}
                >
                    Añadir
                </button>

                <button 
                    className="btn ui-btn-primary shadow-sm" 
                    type={typeButton}
                    disabled={!isFormDataBatchChanged}
                >
                    {onClickActionName}
                </button>
            </div>
        </Form>
    );
}
