import fs from "fs-extra";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { getCookieJarPath } from "./paths.js";
const EMPTY_JAR = { version: 1, cookies: [] };
const COOKIE_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function getDefaultCookiePath(requestPath) {
    if (!requestPath.startsWith("/") || requestPath === "/") {
        return "/";
    }
    const lastSlash = requestPath.lastIndexOf("/");
    return lastSlash <= 0 ? "/" : requestPath.slice(0, lastSlash);
}
function domainMatches(host, domain) {
    return host === domain || host.endsWith(`.${domain}`);
}
function cookieKey(cookie) {
    return `${cookie.name}\u0000${cookie.domain}\u0000${cookie.path}`;
}
function isStoredCookie(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
    }
    const cookie = value;
    return typeof cookie.name === "string"
        && typeof cookie.value === "string"
        && typeof cookie.domain === "string"
        && typeof cookie.hostOnly === "boolean"
        && typeof cookie.path === "string"
        && (cookie.expiresAt === undefined || typeof cookie.expiresAt === "number")
        && typeof cookie.secure === "boolean"
        && typeof cookie.createdAt === "number";
}
export async function loadCookieJar(apiName) {
    const jarPath = getCookieJarPath(apiName);
    if (!(await fs.pathExists(jarPath))) {
        return { ...EMPTY_JAR, cookies: [] };
    }
    const value = await fs.readJson(jarPath);
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new Error(`Cookie jar at '${jarPath}' has an invalid format.`);
    }
    const record = value;
    if (record.version !== 1 || !Array.isArray(record.cookies) || !record.cookies.every(isStoredCookie)) {
        throw new Error(`Cookie jar at '${jarPath}' has an unsupported or invalid format.`);
    }
    return { version: 1, cookies: record.cookies };
}
export async function saveCookieJar(apiName, jar) {
    const jarPath = getCookieJarPath(apiName);
    const tempPath = `${jarPath}.${process.pid}.${randomUUID()}.tmp`;
    await fs.ensureDir(path.dirname(jarPath));
    try {
        await fs.writeJson(tempPath, jar, { spaces: 2 });
        await fs.rename(tempPath, jarPath);
    }
    catch (error) {
        try {
            await fs.remove(tempPath);
        }
        catch (cleanupError) {
            throw new AggregateError([error, cleanupError], `Failed to save cookie jar at '${jarPath}'.`);
        }
        throw error;
    }
}
export async function clearCookieJar(apiName) {
    await fs.remove(getCookieJarPath(apiName));
}
export function applySetCookies(jar, setCookies, responseUrl, now = Date.now()) {
    const url = new URL(responseUrl);
    const cookies = jar.cookies.filter(cookie => cookie.expiresAt === undefined || cookie.expiresAt > now);
    const nextJar = { version: 1, cookies: [...cookies] };
    for (const rawCookie of setCookies) {
        const segments = rawCookie.split(";");
        const pair = segments.shift()?.trim() ?? "";
        const separatorIndex = pair.indexOf("=");
        if (separatorIndex <= 0) {
            throw new Error(`Invalid Set-Cookie value received from '${url.origin}'.`);
        }
        const name = pair.slice(0, separatorIndex).trim();
        const value = pair.slice(separatorIndex + 1).trim();
        if (!COOKIE_NAME_PATTERN.test(name)) {
            throw new Error(`Invalid cookie name received from '${url.origin}'.`);
        }
        let domain = url.hostname.toLowerCase();
        let hostOnly = true;
        let cookiePath;
        let expiresAt;
        let maxAge;
        let secure = false;
        for (const segment of segments) {
            const attribute = segment.trim();
            if (!attribute)
                continue;
            const attributeSeparator = attribute.indexOf("=");
            const attributeName = (attributeSeparator < 0 ? attribute : attribute.slice(0, attributeSeparator)).trim().toLowerCase();
            const attributeValue = attributeSeparator < 0 ? "" : attribute.slice(attributeSeparator + 1).trim();
            if (attributeName === "domain") {
                domain = attributeValue.replace(/^\./, "").toLowerCase();
                hostOnly = false;
            }
            else if (attributeName === "path") {
                cookiePath = attributeValue.startsWith("/") ? attributeValue : undefined;
            }
            else if (attributeName === "expires") {
                const parsedDate = Date.parse(attributeValue);
                if (Number.isNaN(parsedDate)) {
                    throw new Error(`Invalid Expires attribute for cookie '${name}'.`);
                }
                expiresAt = parsedDate;
            }
            else if (attributeName === "max-age" && /^-?\d+$/.test(attributeValue)) {
                maxAge = Number(attributeValue);
            }
            else if (attributeName === "secure") {
                secure = true;
            }
        }
        if (!domain || !domainMatches(url.hostname.toLowerCase(), domain)) {
            throw new Error(`Cookie '${name}' has a Domain attribute that does not match '${url.hostname}'.`);
        }
        const pathValue = cookiePath ?? getDefaultCookiePath(url.pathname);
        const newCookie = {
            name,
            value,
            domain,
            hostOnly,
            path: pathValue,
            ...(maxAge !== undefined
                ? { expiresAt: now + maxAge * 1000 }
                : expiresAt !== undefined
                    ? { expiresAt }
                    : {}),
            secure,
            createdAt: now,
        };
        const key = cookieKey(newCookie);
        const existingIndex = nextJar.cookies.findIndex(cookie => cookieKey(cookie) === key);
        const existing = existingIndex >= 0 ? nextJar.cookies[existingIndex] : undefined;
        if (existingIndex >= 0) {
            nextJar.cookies.splice(existingIndex, 1);
        }
        if ((maxAge !== undefined && maxAge <= 0) || (newCookie.expiresAt !== undefined && newCookie.expiresAt <= now)) {
            continue;
        }
        nextJar.cookies.push({
            ...newCookie,
            ...(existing ? { createdAt: existing.createdAt } : {}),
        });
    }
    return nextJar;
}
function pathMatches(cookiePath, requestPath) {
    if (requestPath === cookiePath) {
        return true;
    }
    if (!requestPath.startsWith(cookiePath)) {
        return false;
    }
    return cookiePath.endsWith("/") || requestPath[cookiePath.length] === "/";
}
export function buildCookieHeader(jar, requestUrl, now = Date.now()) {
    const url = new URL(requestUrl);
    const host = url.hostname.toLowerCase();
    const matches = jar.cookies
        .filter(cookie => cookie.expiresAt === undefined || cookie.expiresAt > now)
        .filter(cookie => cookie.hostOnly ? host === cookie.domain : domainMatches(host, cookie.domain))
        .filter(cookie => pathMatches(cookie.path, url.pathname))
        .filter(cookie => !cookie.secure || url.protocol === "https:")
        .sort((left, right) => right.path.length - left.path.length || left.createdAt - right.createdAt);
    return matches.length > 0
        ? matches.map(cookie => `${cookie.name}=${cookie.value}`).join("; ")
        : undefined;
}
export function mergeCookieHeaders(jarHeader, manualHeader) {
    const cookies = new Map();
    for (const header of [jarHeader, manualHeader]) {
        if (!header)
            continue;
        for (const segment of header.split(";")) {
            const pair = segment.trim();
            const separatorIndex = pair.indexOf("=");
            if (separatorIndex <= 0) {
                throw new Error("Cookie header must contain name=value pairs separated by semicolons.");
            }
            const name = pair.slice(0, separatorIndex).trim();
            const value = pair.slice(separatorIndex + 1).trim();
            cookies.set(name, { name, value });
        }
    }
    return cookies.size > 0
        ? Array.from(cookies.values(), cookie => `${cookie.name}=${cookie.value}`).join("; ")
        : undefined;
}
export function summarizeCookieJar(jar, requestUrl, now = Date.now()) {
    const url = new URL(requestUrl);
    return jar.cookies
        .filter(cookie => cookie.expiresAt === undefined || cookie.expiresAt > now)
        .filter(cookie => cookie.hostOnly ? url.hostname.toLowerCase() === cookie.domain : domainMatches(url.hostname.toLowerCase(), cookie.domain))
        .map(({ name, domain, path: cookiePath, expiresAt, secure }) => ({
        name,
        domain,
        path: cookiePath,
        expiresAt: expiresAt === undefined ? null : new Date(expiresAt).toISOString(),
        secure,
    }));
}
//# sourceMappingURL=cookie-jar.js.map