import Form from "react-bootstrap/Form";
import FormBody from "./FormBody";
import OpenableFields from "./OpenableFields";
import {useSingleTransactionBodyContext} from "../singleTransactionBody/SingleTransactionBodyContext";

export default function InnerForm({
    action,
    fields,
    onClickActionName,
    typeButton = "submit",
    onClick,
}) {
    const {
        disableFormDataButton,
        isFormDataChanged,
    } = useSingleTransactionBodyContext();
 
    const onChange = (event) => {
        const form = event.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        disableFormDataButton?.(data);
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

            <div className="btn-wrapper">
                <button 
                    className="btn ui-btn-primary shadow-sm" 
                    type={typeButton}
                    disabled={!isFormDataChanged}
                >
                    {onClickActionName}
                </button>
            </div>
        </Form>
    );
}