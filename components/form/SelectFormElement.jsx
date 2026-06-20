import Form from "react-bootstrap/Form";
import { UseFormContext } from "./FormContext";

export default function SelectFormElement({ nameField, idField, options = [] }) {
    const context = UseFormContext();
    const fieldKey = idField || nameField;
    const hiddenFieldsMap = context?.hiddenFieldsMap ?? context?.hidenFieldsMap ?? {};
    const externalOnChange = context?.onChangeTextFieldsMap?.[fieldKey];

    const isReactable = Object.prototype.hasOwnProperty.call(hiddenFieldsMap, fieldKey);
    const value = context?.currentData?.[fieldKey] ?? "";

    const onChange = (event) => {
        const nextValue = event.target.value;

        context?.handleCurrentDataChange((prev) => ({
            ...prev,
            [fieldKey]: nextValue,
        }));

        if (isReactable) {
            context?.handleFieldReaction(fieldKey, nextValue);
        }

        externalOnChange?.(event);
    };

    return (
        <Form.Group className="ui-form-group">
            <Form.Label htmlFor={idField} className="ui-form-label">
                {nameField}:
            </Form.Label>

            <Form.Select
                className="ui-form-select"
                id={idField}
                name={fieldKey}
                value={value}
                onChange={onChange}
            >
                <option value="" disabled hidden>
                    Seleccione {nameField}
                </option>
                {options.map((option, index) => (
                    <option
                        key={`${fieldKey}-${option?.value ?? index}`}
                        value={option?.value ?? ""}
                    >
                        {option?.name ?? option?.value ?? "Sin nombre"}
                    </option>
                ))}
            </Form.Select>
        </Form.Group>
    );
}
