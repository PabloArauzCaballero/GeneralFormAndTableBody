import FormBody from "../form/FormBody";
import OpenableFields from "../form/OpenableFields";
import Form from "react-bootstrap/Form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRotateRight,
    faMagnifyingGlass,
    faDownload,
} from "@fortawesome/free-solid-svg-icons";
import onDownload from "./onDownload";
import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css'; 


export default function TableNavBar({
    tableName,
    filterFields = [],
    description,
}) {
    const {
        tableData,
        reloadTable,
        applyFilters,
        loading,
    } = useSingleTransactionBodyContext();

    const onClickOnDownload = () => {
        onDownload(tableData, `${tableName || "tabla"}-${Date.now()}.csv`);
    };

    return (
        <div className="ui-table-toolbar">
            <div className="ui-table-toolbar-main">
                <div className="ui-table-title-block">
                    <h2 className="ui-table-title">{tableName}</h2>
                    <p className="ui-table-subtitle">
                        {description}
                    </p>
                </div>

                <Form className="ui-table-actions" onSubmit={applyFilters}>
                    <div className="ui-filter-group">
                        <FormBody fields={filterFields} />
                        <OpenableFields />
                    </div>

                    <div className="ui-button-group">
                        <Tippy content="Recargar selección" placement="top">
                            <button
                                type="button"
                                className="btn ui-btn ui-btn-secondary"
                                onClick={reloadTable}
                                disabled={loading}
                            >
                                <FontAwesomeIcon icon={faArrowRotateRight} />
                            </button>
                        </Tippy>

                        <Tippy content="Cargar filtros" placement="top">
                            <button
                                type="submit"
                                className="btn ui-btn ui-btn-primary"
                                disabled={loading}
                            >
                                <FontAwesomeIcon icon={faMagnifyingGlass} />
                            </button>
                        </Tippy>

                        <Tippy content="Descargar selección" placement="top">
                            <button
                                className="btn ui-btn ui-btn-primary"
                                type="button"
                                disabled={loading || !tableData?.length}
                                onClick={onClickOnDownload}
                            >
                                <FontAwesomeIcon icon={faDownload} />
                            </button>
                        </Tippy>
                    </div>
                </Form>
            </div>
        </div>
    );
}
