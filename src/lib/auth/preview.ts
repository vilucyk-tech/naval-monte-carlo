/**
 * Shared LIVE-PREVIEW OAuth client (server-only — NEVER import from the client).
 *
 * The sandbox serves each live preview on a dynamic `https://*.grok-sandbox.com`
 * URL, which can't be pre-registered per app. The broker instead exposes ONE
 * shared "preview" client that accepts any
 * `https://*.grok-sandbox.com/api/auth/oauth2/callback/*`.
 *
 * The preview client secret is NEVER shipped in source. Supply it at runtime via
 * `GROK_PREVIEW_CLIENT_SECRET` (or the deployer-injected `GROK_AUTH_CLIENT_SECRET`).
 * When auth is off (`VITE_AUTH_ENABLED=false`), neither is required.
 */

/** Read an env var, treating empty/whitespace as unset. */
const env = (key: string): string | undefined => {
  const value = process.env[key]?.trim();
  return value ? value : undefined;
};

export const PREVIEW_CLIENT_ID = "grok_preview";

/** Preview OAuth secret from the environment only — never a baked-in literal. */
export const PREVIEW_CLIENT_SECRET =
  env("GROK_PREVIEW_CLIENT_SECRET") ?? env("GROK_AUTH_CLIENT_SECRET");

/** The shared auth broker issuer (OIDC discovery lives under it). */
export const GROK_ISSUER_DEFAULT = "https://auth.grok.me";

/**
 * Host patterns whose callbacks the preview client accepts. Better Auth derives
 * the live preview's real origin from the request host and validates it against
 * this list (wildcard-matched), so the OAuth `redirect_uri` becomes the concrete
 * `https://<preview-host>/api/auth/oauth2/callback/...` the broker allows.
 */
export const PREVIEW_ALLOWED_HOSTS = ["*.grok-sandbox.com"] as const;
