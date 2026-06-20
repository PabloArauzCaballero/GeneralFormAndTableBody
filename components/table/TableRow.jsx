import TableCell from "./TableCell";
import {
    faPen,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";
import onDelete from "../../scripts/API Consume/onDeleteCallback";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css'; 


function buildCurrentDataObject(row, fields) {
    const rowData = {};
    
    for (let i = 0; i < fields.length; i += 1) {
        rowData[fields[i].name || fields[i]] = row[i];
    }

    return rowData;
}

function inferIdVal(row, fields) {
    for (let i = 0; i < fields.length; i += 1) {
        const currentField = fields[i].name || fields[i];
        if (String(currentField).toLowerCase().includes("id")) {
            return {
                id: row[i],
            };
        }
    }

    return {};
}

export default function TableRow({ row = [], fields = [], isSingle, details=[]}) {
    const {
        endpoint,
        reloadForm,
        reloadTable,
        openModal,
        replaceTableForm,
        setIsEdit,
    } = useSingleTransactionBodyContext();

    const currentData = buildCurrentDataObject(row, fields);
    const idObj = inferIdVal(row, fields);

    const onClickEdit = () => {
        if(isSingle) reloadForm(currentData);
        else replaceTableForm(details);

        setIsEdit(true);
        document.getElementById("form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const onClickDelete = async () => {
        if (!endpoint) {
            openModal?.("error", "No se pudo eliminar", "No hay endpoint configurado para la eliminación.");
            return;
        }

        if (!Number.isSafeInteger(Number(idObj?.id))) {
            openModal?.("error", "No se pudo eliminar", "No se encontró un identificador válido en la fila.");
            return;
        }

        try {
            await onDelete(Number(idObj.id), endpoint);
            await reloadTable?.();
            openModal?.("success", "Registro eliminado", "El registro se eliminó correctamente.");
        } catch (error) {
            openModal?.(
                "error",
                "No se pudo eliminar",
                error?.message || "Ocurrió un error inesperado al eliminar el registro.",
            );
        }
    };

    return (
        <tr>
            {row.map((val, index) => (
                <TableCell
                    key={`${index}-${String(val)}`}
                    val={val}
                    fieldName={fields[index]?.name ?? fields[index]}
                />
            ))}

            <td className="d-flex gap-2">
                <Tippy content="Editar registro" placement="top">
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={onClickEdit}
                    >
                        <FontAwesomeIcon icon={faPen} />
                    </button>
                </Tippy>

                <Tippy content="Eliminar registro" placement="top">
                    <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={onClickDelete}
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </button>
                </Tippy>
            </td>
        </tr>
    );
}
