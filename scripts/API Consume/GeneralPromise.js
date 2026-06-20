function validateQuery(query) {
    if (typeof query !== "object" || query === null || Array.isArray(query)) {
        throw new Error("Invalid entry for query");
    }
}

function validateParams(params) {
    if (!Array.isArray(params)) {
        throw new Error("Invalid entry for params");
    }
}

function validateMethod(method) {
    const validMethods = ["GET", "POST", "PUT", "PATCH", "DELETE"];

    if (typeof method !== "string") {
        throw new Error("Invalid entry for method");
    }

    const upperMethod = method.toUpperCase();
    if (!validMethods.includes(upperMethod)) {
        throw new Error("Invalid method");
    }

    return upperMethod;
}

function validateEndpointURL(endpointURL) {
    if (typeof endpointURL !== "string" || endpointURL.trim() === "") {
        throw new Error("Invalid endpointURL");
    }
}

function validateBody(body, method) {
    const methodsWithBody = ["POST", "PUT", "PATCH"];

    if (methodsWithBody.includes(method)) {
        if (body === undefined || body === null || typeof body !== "object" || Array.isArray(body)) {
            throw new Error(`Invalid body for method ${method}`);
        }
    }
}

function sanitizeQuery(query = {}) {
    return Object.fromEntries(
        Object.entries(query).filter(([, value]) => value !== undefined && value !== null && value !== "")
    );
}

export default async function consume(
    endpointURL,
    method,
    body = {},
    params = [],
    query = {},
) {
    validateParams(params);
    validateQuery(query);
    validateEndpointURL(endpointURL);

    const normMethod = validateMethod(method);
    validateBody(body, normMethod);

    const cleanBaseUrl = endpointURL.endsWith("/")
        ? endpointURL
        : `${endpointURL}/`;

    const paramsNorm = params
        .map((param) => encodeURIComponent(String(param)))
        .join("/");

    const fullURL = paramsNorm ? cleanBaseUrl + paramsNorm : cleanBaseUrl;

    const url = new URL(fullURL);
    url.search = new URLSearchParams(sanitizeQuery(query)).toString();

    const config = {
        method: normMethod,
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
    };

    if (["POST", "PUT", "PATCH"].includes(normMethod)) {
        config.body = JSON.stringify(body);
    }

    const response = await fetch(url.toString(), config);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText || "Request failed"}`);
    }

    const contentType = response.headers.get("content-type");

    if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Response is not valid JSON");
    }

    const data = await response.json();

    if (data === null || data === undefined) {
        throw new Error("Server returned empty data");
    }

    return data;
}
