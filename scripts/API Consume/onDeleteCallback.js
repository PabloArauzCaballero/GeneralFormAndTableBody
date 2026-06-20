import consume from "./GeneralPromise"

export default async function onDelete(
    idDBTransaction,
    endpointURL,
){
    // DELETRE
    const result = await consume(
        endpointURL,
        "DELETE",
        {}, // body
        (idDBTransaction && Number.isSafeInteger(idDBTransaction))?[idDBTransaction]: [], // params
        {}, // query
    );

    return result;
}