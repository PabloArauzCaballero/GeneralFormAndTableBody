import InputFormElement from "./InputFormElement";
import SelectFormElement from "./SelectFormElement";

export default function FormBody({ fields = [] }) {
    return (
        <>
            {fields.map((field, index) => {
                if (field?.typeField === "input") {
                    return (
                        <InputFormElement
                            key={field?.props?.idField || field?.props?.nameField || index}
                            {...field.props}
                        />
                    );
                }

                if (field?.typeField === "select") {
                    return (
                        <SelectFormElement
                            key={field?.props?.idField || field?.props?.nameField || index}
                            {...field.props}
                        />
                    );
                }

                return null;
            })}
        </>
    );
}
