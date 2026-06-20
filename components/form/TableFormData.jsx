import {useSingleTransactionBodyContext} from "../singleTransactionBody/SingleTransactionBodyContext"
import {
    faPen,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css'; 



export default function TableFormData({fields = []}){
    const {
        formDataBatch, 
        delRowFormDataBatch, 
        updateCurrentFormDataBatchSingle
    } = useSingleTransactionBodyContext();    
   

    return (
        <div className="table-responsive ui-table-wrapper ui-table-form-batch">
            <table className="table table-hover align-middle ui-table">
                <thead className="ui-table-head">
                    <tr>
                        {fields.map((field, index) => (
                            <th
                                scope="col"
                                key={field?.props?.idField || field?.nameField || index}
                            >
                                {field?.props?.nameField || field?.idField || "-"}
                            </th>
                        ))}
                        <th scope = "col">
                            ACCIÓN
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {
                        (formDataBatch.length > 0) ? 
                        (<>
                            {
                                formDataBatch.map((rowData, index)=> (
                                <tr key={index}>
                                    {
                                        Object.entries(rowData).map(([name, val]) => (
                                            <td key={name} className="align-middle">{val ?? "-"}</td>
                                        ))
                                    }
                                    <td className="d-flex gap-2">
                                        <Tippy content="Editar fila" placement="top">
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={()=>{
                                                    updateCurrentFormDataBatchSingle(index);
                                                }}
                                            >
                                                <FontAwesomeIcon icon={faPen} />
                                            </button>
                                        </Tippy>
                                        
                                        <Tippy content="Eliminar fila" placement="top">
                                            <button
                                                type="button"
                                                className="btn btn-outline-danger"
                                                onClick={() => {
                                                    delRowFormDataBatch(index);
                                                }}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </Tippy>

                                    </td>
                                </tr>
                                ))
                            }
                        </>) : (
                            <tr>
                                <td
                                    colSpan={(fields.length || 1) + 1}
                                    className="text-center text-muted py-4"
                                >
                                    No hay registros disponibles
                                </td>
                            </tr>
                        )
                    }   
                </tbody>
            </table>
        </div>
    );
}