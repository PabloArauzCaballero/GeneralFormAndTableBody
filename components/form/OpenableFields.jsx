import { UseFormContext } from "./FormContext";
import FormBody from "./FormBody";

export default function OpenableFields() {
    const { currentHiddenFields } = UseFormContext();

    if (!currentHiddenFields || currentHiddenFields.length === 0) {
        return null;
    }

    return (
        <div className="ui-form-extra">
            <p className="ui-form-extra-title">Información adicional</p>
            <FormBody fields={currentHiddenFields} />
        </div>
    );
}