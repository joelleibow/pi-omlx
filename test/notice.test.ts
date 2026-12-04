import { strict as assert } from "node:assert";
import { test } from "vitest";
import { startupNotice } from "../src/notice.ts";

// The stored entry's type alone decides the start's one warning: only an
// OAuth-shaped entry earns the remedy, and a start with no models says nothing,
// because a refresh publishes them on its own.
test("an api-key entry, or none, says nothing", () => {
	for (const storedType of [undefined, "api_key"]) {
		assert.equal(startupNotice(storedType), undefined);
	}
});

test("an oauth-shaped entry takes the remedy", () => {
	const notice = startupNotice("oauth");
	assert.ok(notice, "no remedy for an oauth-shaped entry");
	// pi 1.5.2's /logout takes no provider argument - it opens the
	// selector - while /login does take one.
	assert.ok(!notice.includes("/logout omlx"), notice);
	assert.match(notice, /run \/logout/);
	assert.match(notice, /choose OMLX/);
	assert.match(notice, /\/login omlx/);
	assert.ok(notice.indexOf("/logout") < notice.indexOf("/login"), notice);
});
