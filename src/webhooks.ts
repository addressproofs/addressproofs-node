// Hand-written (kept on regeneration via .openapi-generator-ignore).
// Checks the AddressProofs-Signature header of a webhook request:
//   t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<raw body>" keyed with your webhook secret>
// Uses Web Crypto, so it runs in Node 18+, browsers, Deno, Bun and Workers.

export interface VerifyWebhookOptions {
    /** How old a signature may be, in seconds (default 300). */
    toleranceSeconds?: number;
    /** The current time in unix seconds (for tests). */
    now?: number;
}

/**
 * True when `header` is a valid, recent signature of `rawBody` with `secret`.
 * Pass the body exactly as received: parsing and re-serialising JSON changes the bytes.
 */
export async function verifyWebhook(
    rawBody: string | Uint8Array,
    header: string | null | undefined,
    secret: string,
    options: VerifyWebhookOptions = {},
): Promise<boolean> {
    const parts = new Map<string, string>();
    for (const part of String(header ?? "").split(",")) {
        const i = part.indexOf("=");
        if (i > 0) parts.set(part.slice(0, i).trim(), part.slice(i + 1).trim());
    }
    const t = Number(parts.get("t"));
    const v1 = parts.get("v1") ?? "";
    if (!Number.isInteger(t) || !/^[0-9a-f]{64}$/.test(v1)) return false;
    const now = options.now ?? Math.floor(Date.now() / 1000);
    if (Math.abs(now - t) > (options.toleranceSeconds ?? 300)) return false;

    const enc = new TextEncoder();
    const body = typeof rawBody === "string" ? enc.encode(rawBody) : rawBody;
    const message = new Uint8Array(enc.encode(`${t}.`).length + body.length);
    message.set(enc.encode(`${t}.`));
    message.set(body, enc.encode(`${t}.`).length);
    const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, message));
    const expected = Array.from(mac, (b) => ("0" + b.toString(16)).slice(-2)).join("");
    let diff = 0;
    for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ v1.charCodeAt(i);
    return diff === 0;
}
