const TRANSPORT_HEADER_ALLOWLIST = [
    "location",
    "www-authenticate",
    "retry-after",
    "x-request-id",
    "traceparent",
];
function splitSetCookieHeader(value) {
    return value.split(/,(?=\s*[^=;,\s]+\s*=)/).map(cookie => cookie.trim()).filter(Boolean);
}
function getRedactedRequestHeaders(headers) {
    const result = {};
    headers.forEach((value, name) => {
        result[name] = /auth|cookie|api[-_]?key|token|secret|session/i.test(name)
            ? "[REDACTED]"
            : value;
    });
    return result;
}
export function resolveFetchUrl(baseUrl, path) {
    if (!/^https?:\/\//i.test(baseUrl)) {
        throw new Error(`Invalid baseUrl: "${baseUrl}". Must include http:// or https://`);
    }
    const base = baseUrl.endsWith("/")
        ? baseUrl
        : `${baseUrl}/`;
    return new URL(path.replace(/^\//, ""), base).toString();
}
export class FetchClient {
    baseUrl;
    verboseTransport;
    constructor(baseUrl, verboseTransport = false) {
        this.baseUrl = baseUrl;
        this.verboseTransport = verboseTransport;
    }
    async request(method, path, options = {}) {
        const finalUrl = resolveFetchUrl(this.baseUrl, path);
        const hasBody = "body" in options &&
            options.body !== undefined &&
            method !== "GET" &&
            method !== "HEAD";
        const headers = new Headers(options.headers ?? {});
        let body = null;
        if (hasBody) {
            const requestBody = options.body;
            const isFormData = typeof FormData !== "undefined" && requestBody instanceof FormData;
            const isBlob = typeof Blob !== "undefined" && requestBody instanceof Blob;
            const isArrayBuffer = requestBody instanceof ArrayBuffer || ArrayBuffer.isView(requestBody);
            const isBuffer = typeof Buffer !== "undefined" && Buffer.isBuffer(requestBody);
            if (isFormData) {
                headers.delete("Content-Type");
                body = requestBody;
            }
            else if (isBlob || isArrayBuffer || isBuffer || typeof requestBody === "string") {
                body = requestBody;
            }
            else {
                if (!headers.has("Content-Type")) {
                    headers.set("Content-Type", "application/json");
                }
                body = JSON.stringify(requestBody);
            }
        }
        const response = await fetch(finalUrl, {
            method,
            headers,
            body
        });
        const text = await response.text();
        let responseBody = {};
        if (text.trim().length > 0) {
            try {
                responseBody = JSON.parse(text);
            }
            catch {
                responseBody = text;
            }
        }
        const responseHeaders = response.headers;
        const getSetCookie = responseHeaders?.getSetCookie;
        const combinedSetCookie = responseHeaders?.get("set-cookie");
        const setCookies = typeof getSetCookie === "function"
            ? getSetCookie.call(responseHeaders)
            : combinedSetCookie
                ? splitSetCookieHeader(combinedSetCookie)
                : [];
        const headersSubset = {};
        for (const name of TRANSPORT_HEADER_ALLOWLIST) {
            const value = responseHeaders?.get(name);
            if (value !== null && value !== undefined) {
                headersSubset[name] = value;
            }
        }
        return {
            body: responseBody,
            transport: {
                status: response.status,
                statusText: response.statusText,
                setCookies,
                headers: headersSubset,
                ...(this.verboseTransport ? { requestHeadersSent: getRedactedRequestHeaders(headers) } : {}),
                ...(responseHeaders?.get("content-type")
                    ? { contentType: responseHeaders.get("content-type") }
                    : {}),
                ...(responseHeaders?.get("content-disposition")
                    ? { contentDisposition: responseHeaders.get("content-disposition") }
                    : {}),
            },
            responseUrl: response.url || finalUrl,
        };
    }
    get(path, options) {
        return this.request("GET", path, options);
    }
    head(path, options) {
        return this.request("HEAD", path, options);
    }
    options(path, options) {
        return this.request("OPTIONS", path, options);
    }
    post(path, options) {
        return this.request("POST", path, options);
    }
    put(path, options) {
        return this.request("PUT", path, options);
    }
    patch(path, options) {
        return this.request("PATCH", path, options);
    }
    delete(path, options) {
        return this.request("DELETE", path, options);
    }
}
//# sourceMappingURL=http-client.js.map