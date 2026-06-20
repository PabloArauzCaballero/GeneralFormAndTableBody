import consume from "./GeneralPromise";

export default async function onPatch(
    event,
    idDBTransaction,
    endpointURL,
    schema,
    globalValCallback = () => ({ ok: true }),
) {
    event?.preventDefault?.();

    const form = event?.target;
    const formData = form ? new FormData(form) : new FormData();
    const inputData = Object.fromEntries(formData.entries());

    const valResult = 
        schema?.safeParse ? schema.safeParse(inputData) : { success: false, error: "Error, schema no configurado o invalido."};

    if (!valResult.success) {
        throw new Error(`Invalid fields on valData: ${JSON.stringify(valResult.error?.flatten?.() ?? valResult.error)}`);
    }

    const valData = valResult.data;
    const resultGlobalCallback = globalValCallback(valData);
    if (!resultGlobalCallback?.ok) {
        throw new Error(`Invalid global fields on valData: ${resultGlobalCallback?.message || "No message"}`);
    }

    const result = await consume(
        endpointURL,
        "PATCH",
        valData,
        (idDBTransaction && Number.isSafeInteger(idDBTransaction)) ? [idDBTransaction] : [],
        {},
    );

    return result;
}
