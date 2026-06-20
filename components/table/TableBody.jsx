import TableRow from "./TableRow";
import { UseTableContext } from "./TableContext";

export default function TableBody({isSingle}) {
    const context = UseTableContext();

    if (!context) {
        throw new Error("Empty context");
    }

    const { currentFields, currentData } = context;

    return (
        <tbody>
            {currentData.length > 0 ? (
                currentData.map((row, index) => (
                    <TableRow
                        key={((isSingle) ? row?.id : row?.summarize?.id) || index}
                        fields={currentFields}
                        row={currentFields.map(
                            (field) => (isSingle) ? row[field?.name || field] : row?.summarize[field?.name || field]
                        )}
                        isSingle={isSingle}
                        details={(isSingle)?{}:row?.details}
                    />
                ))
            ) : (
                <tr>
                    <td
                        colSpan={(currentFields.length || 1) + 1}
                        className="text-center text-muted py-4"
                    >
                        No hay registros disponibles
                    </td>
                </tr>
            )}
        </tbody>
    );
}
