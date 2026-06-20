import TableColumn from "./TableColumn";
import { UseTableContext } from "./TableContext";

export default function TableHeader() {
    const context = UseTableContext();

    if (!context) {
        throw new Error("Empty context");
    }

    const { currentFields } = context;

    return (
        <thead className="ui-table-head">
            <tr>
                {currentFields.map((field, index) => (
                    <TableColumn
                        key={field?.name || index }
                        name={field?.label || field || "Nombre no configurado"}
                    />
                ))}
                <th scope="col">
                    Acciones
                </th>
            </tr>
        </thead>
    );
}