export interface StoredCookie {
    name: string;
    value: string;
    domain: string;
    hostOnly: boolean;
    path: string;
    expiresAt?: number;
    secure: boolean;
    createdAt: number;
}
export interface CookieJar {
    version: 1;
    cookies: StoredCookie[];
}
export declare function loadCookieJar(apiName: string): Promise<CookieJar>;
export declare function saveCookieJar(apiName: string, jar: CookieJar): Promise<void>;
export declare function clearCookieJar(apiName: string): Promise<void>;
export declare function applySetCookies(jar: CookieJar, setCookies: string[], responseUrl: string, now?: number): CookieJar;
export declare function buildCookieHeader(jar: CookieJar, requestUrl: string, now?: number): string | undefined;
export declare function mergeCookieHeaders(jarHeader: string | undefined, manualHeader: string | undefined): string | undefined;
export declare function summarizeCookieJar(jar: CookieJar, requestUrl: string, now?: number): {
    name: string;
    domain: string;
    path: string;
    expiresAt: string | null;
    secure: boolean;
}[];
