export interface HttpRequestOptionsBase {
    headers?: Record<string, string>;
    query?: Record<string, string | number | boolean | undefined>;
}
export interface HttpRequestWithBodyOptions extends HttpRequestOptionsBase {
    body?: any;
}
export interface HttpTransport {
    status: number;
    statusText: string;
    setCookies: string[];
    headers: Record<string, string>;
    contentType?: string;
    contentDisposition?: string;
    requestHeadersSent?: Record<string, string>;
}
export interface HttpResponse<T = unknown> {
    body: T;
    transport: HttpTransport;
    responseUrl: string;
}
export interface HttpClient {
    get<T = unknown>(url: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    head<T = unknown>(url: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    options<T = unknown>(url: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    post<T = unknown>(url: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    put<T = unknown>(url: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    patch<T = unknown>(url: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    delete<T = unknown>(url: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
}
export declare function resolveFetchUrl(baseUrl: string, path: string): string;
export declare class FetchClient implements HttpClient {
    private readonly baseUrl;
    private readonly verboseTransport;
    constructor(baseUrl: string, verboseTransport?: boolean);
    private request;
    get<T>(path: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    head<T>(path: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    options<T>(path: string, options?: HttpRequestOptionsBase): Promise<HttpResponse<T>>;
    post<T>(path: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    put<T>(path: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    patch<T>(path: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
    delete<T>(path: string, options?: HttpRequestWithBodyOptions): Promise<HttpResponse<T>>;
}
