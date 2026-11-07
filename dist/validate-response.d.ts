import { type Updates } from "./helper/json-updater.js";
type RequestJson = {
    parameters?: Array<{
        name: string;
        in: "path" | "query" | "header";
        value: unknown;
    }> | null;
    requestBody?: unknown;
    query?: string;
    variables?: Record<string, unknown>;
};
type RequestBodyTransport = {
    kind: "json";
    body: unknown;
    headers: Record<string, string>;
} | {
    kind: "multipart";
    body: FormData;
    headers: Record<string, string>;
} | {
    kind: "binary";
    body: Buffer;
    headers: Record<string, string>;
};
type MakeRequestResult = {
    request: any;
    response: any;
    warnings?: string[];
};
export declare function buildRequestBodyTransport(operationSchema: any, requestJsonOrBody: unknown): Promise<RequestBodyTransport>;
export declare function getSchemaType(apiName: string): Promise<"openapi" | "graphql">;
export declare function collectRequestUpdateTypeWarnings(requestJson: RequestJson, requestJsonUpdates: Updates): string[];
export declare function ensureResponseSchema(apiName: string, operationId: string): Promise<any>;
export declare function makeRequest(apiName: string, operationId: string, force?: boolean, cliHeaders?: Record<string, string>, requestJsonUpdates?: Updates, requestJsonWarnings?: string[], omitEmpty?: boolean, forceRequest?: boolean, noCookieJar?: boolean, verboseTransport?: boolean): Promise<MakeRequestResult>;
export declare function validateResponse(apiName: string, operationId: string, force?: boolean, cliHeaders?: Record<string, string>, requestJsonUpdates?: Updates, requestJsonWarnings?: string[], omitEmpty?: boolean, forceRequest?: boolean, noCookieJar?: boolean, verboseTransport?: boolean): Promise<{
    valid: boolean;
    errors?: string[];
    warnings?: string[];
}>;
export declare function prepareRequestTemplate(apiName: string, sanitizedOperationId: string, force?: boolean, forceRequest?: boolean): Promise<{
    requestJsonPath: string;
    responseJsonPath: string;
    requestJson: RequestJson;
}>;
export declare function resolveOperationRequestUrl(apiName: string, operationId: string, baseUrl: string): Promise<string>;
export declare function getDeterministicRequestBody(operation: any): any;
export declare function getDeterministicResponseBody(operation: any): any;
export {};
