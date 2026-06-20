import { useSingleTransactionBodyContext } from "../singleTransactionBody/SingleTransactionBodyContext";

export default function TransactionModal() {
    const context = useSingleTransactionBodyContext();

    if (!context?.modalState?.show) {
        return null;
    }

    const { modalState, closeModal } = context;
    const isError = modalState.type === "error";

    return (
        <div className="ui-modal-backdrop" onClick={closeModal}>
            <div className="ui-modal-card" onClick={(event) => event.stopPropagation()}>
                <div className="ui-modal-header">
                    <div>
                        <span className={`ui-modal-status ${isError ? "is-error" : "is-success"}`}>
                            {isError ? "Operación con error" : "Operación completada"}
                        </span>
                        <h3 className="ui-modal-title">{modalState.title}</h3>
                    </div>

                    <button type="button" className="ui-modal-close" onClick={closeModal}>
                        ×
                    </button>
                </div>

                <div className="ui-modal-body">
                    <p className="ui-modal-message">{modalState.message}</p>
                </div>

                <div className="ui-modal-footer">
                    <button type="button" className="btn ui-btn ui-btn-primary" onClick={closeModal}>
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
