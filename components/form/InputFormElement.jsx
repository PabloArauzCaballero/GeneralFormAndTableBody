import Form from "react-bootstrap/Form";
import { UseFormContext } from "./FormContext";

export default function InputFormElement({
    nameField,
    idField,
    hintText,
    defaultValue,
    type,
}) {
    const context = UseFormContext();

    const fieldKey = idField || nameField;
    const contextValue = context?.currentData?.[fieldKey];
    const value = contextValue ?? defaultValue ?? "";
    const externalOnChange = context?.onChangeTextFieldsMap?.[fieldKey];

    const handleChange = (e) => {
        const nextValue = e.target.value;

        context?.handleCurrentDataChange((prev) => ({
            ...prev,
            [fieldKey]: nextValue,
        }));

        externalOnChange?.(e);
        
    };

    return (
        <Form.Group className="ui-form-group">
            <Form.Label htmlFor={idField} className="ui-form-label">
                {nameField}:
            </Form.Label>

            <Form.Control
                type={type}
                id={idField}
                name={fieldKey}
                placeholder={hintText}
                value={value}
                className={`ui-form-control ${type === "number" ? "numeros-contables" : ""}`}
                onChange={handleChange}
            />
        </Form.Group>
    );
}