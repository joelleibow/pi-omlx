/**
 * Ruling B's remedy for a stored entry pi no longer reads (D8, D9). `/logout`
 * takes no provider argument in pi 1.5.2 — it opens the selector — while
 * `/login` does take one.
 */
const OAUTH_REMEDY =
	"oMLX still holds an old OAuth-style login that pi no longer reads; run /logout, choose OMLX, then run /login omlx.";

/**
 * The one sentence a session's start earns, or `undefined`, decided by the
 * stored `omlx` entry's type as `auth.json` presents it. A start with no oMLX
 * models earns nothing: a refresh publishes them on its own.
 */
export function startupNotice(
	storedType: string | undefined,
): string | undefined {
	return storedType === "oauth" ? OAUTH_REMEDY : undefined;
}
