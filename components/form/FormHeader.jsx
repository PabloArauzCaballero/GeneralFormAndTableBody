import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css'; 

export default function FormHeader({ formName }) {
    const {isEdit, cleanAllFormData} = useSingleTransactionBodyContext();
    console.log(isEdit);

    return (
        <h2 
            className="ui-form-title mb-4"
        >
            {formName}
            
            <div className="d-flex gap-2">
                
                {
                    isEdit ? (
                        <Tippy content="Descartar cambios" placement="top">
                            <button 
                                className="btn btn-outline-danger"
                                disabled={!isEdit}
                                onClick={cleanAllFormData}
                            >
                                <FontAwesomeIcon icon={faXmark}/>    
                            </button>
                        </Tippy>): null
                }

                <span className="type-form badge rounded-pill px-3 py-2">
                    {isEdit ? "Edición": "Creación"}
                </span>
            </div>        
        </h2>
    );
}