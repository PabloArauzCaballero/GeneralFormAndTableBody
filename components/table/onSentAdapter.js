import onGet from "../../scripts/API Consume/onGetCallback";

export default function createTableOnSentAdapter({
    endpoint,
    schema,
    globalCallback = () => ({ ok: true }),
}) {
    return async function onSent(event) {
        return onGet(
            event,
            null,
            endpoint,
            schema,
            globalCallback,
        );
    };
}
