export default function createBodyOnSentAdapter({
    formSubmitAdapter,
    reloadTable,
    clearFormData,
    clearCurrentData,
    openModal,
}) {
    return async function onSent(event) {
        try {
            const result = await formSubmitAdapter(event);

            await reloadTable?.();

            event?.target?.reset?.();
            clearFormData?.();
            clearCurrentData?.();

            const successMessage = result?.mode === "batch"
                ? "El lote se creó correctamente."
                : result?.method === "PATCH"
                    ? "El registro se actualizó correctamente."
                    : "El registro se creó correctamente.";

            openModal?.(
                "success",
                "Operación completada",
                successMessage,
            );

            return result;
        } catch (error) {
            openModal?.(
                "error",
                "No se pudo completar la operación",
                error?.message || "Ocurrió un error inesperado.",
            );

            return {
                ok: false,
                error,
            };
        }
    };
}
