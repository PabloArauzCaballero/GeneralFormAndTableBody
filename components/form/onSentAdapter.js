import onPost from "../../scripts/API Consume/onPostCallback";
import onPatch from "../../scripts/API Consume/onPatchCallback";
import consume from "../../scripts/API Consume/GeneralPromise";

function validateBatchRows(schema, currentBatch = [], globalCallback = () => ({ ok: true })) {
    if (!Array.isArray(currentBatch) || currentBatch.length === 0) {
        throw new Error("No hay filas cargadas en el batch.");
    }

    return currentBatch.map((row, index) => {
        const valResult = schema?.safeParse
            ? schema.safeParse(row)
            : {
                  success: false,
                  error: "Error, schema no configurado o invalido.",
              };

        if (!valResult.success) {
            throw new Error(
                `Fila ${index + 1} inválida: ${JSON.stringify(valResult.error?.flatten?.() ?? valResult.error)}`,
            );
        }

        const validatedRow = valResult.data;
        const resultGlobalCallback = globalCallback(validatedRow, index, currentBatch);

        if (!resultGlobalCallback?.ok) {
            throw new Error(
                `Fila ${index + 1} inválida por regla global: ${resultGlobalCallback?.message || "No message"}`,
            );
        }

        return validatedRow;
    });
}

export default function createFormSubmitAdapter({
    endpoint,
    schema,
    globalCallback = () => ({ ok: true }),
    currentData = {},
    currentBatch = [],
    isSingle = true,
    userId = 999,
}) {
    return async function submitForm(event) {
        if (!isSingle) {
            event?.preventDefault?.();

            const validatedBatch = validateBatchRows(schema, currentBatch, globalCallback);
            const payload = {
                user_id: userId,
                batch: validatedBatch,
            };

            await consume(endpoint, "POST", payload, [], {});

            return {
                ok: true,
                method: "POST",
                id: null,
                mode: "batch",
                payload,
            };
        }

        const hasCurrentData =
            !!currentData && Object.keys(currentData).length > 0;

        const idDBTransaction = Number(
            currentData?.id ?? currentData?.idDBTransaction,
        );

        const shouldPatch =
            hasCurrentData && Number.isSafeInteger(idDBTransaction);

        if (shouldPatch) {
            await onPatch(
                event,
                idDBTransaction,
                endpoint,
                schema,
                globalCallback,
            );

            return {
                ok: true,
                method: "PATCH",
                id: idDBTransaction,
                mode: "single",
            };
        }

        await onPost(
            event,
            endpoint,
            schema,
            globalCallback,
        );

        return {
            ok: true,
            method: "POST",
            id: null,
            mode: "single",
        };
    };
}
