import { describe, expect, test } from "vitest";
import { defaultData } from "../../state";
import { STRINGS } from "../../strings";
import { ribbonAction, ribbonLabel, shouldShowWelcomeNotice } from "../welcome";

function connected() {
	return {
		...defaultData(),
		connection: { url: "https://example.convex.site" },
		welcomeShown: true,
	};
}

describe("welcome notice", () => {
	test("shows once for an unconnected vault", () => {
		expect(shouldShowWelcomeNotice(defaultData())).toBe(true);
		expect(
			shouldShowWelcomeNotice({ ...defaultData(), welcomeShown: true }),
		).toBe(false);
	});

	test("never shows for a connected vault", () => {
		expect(
			shouldShowWelcomeNotice({ ...connected(), welcomeShown: false }),
		).toBe(false);
	});
});

describe("ribbon", () => {
	test("opens settings and says so while disconnected", () => {
		expect(ribbonAction(defaultData())).toBe("settings");
		expect(ribbonLabel(defaultData())).toBe(STRINGS.welcome.ribbonDisconnected);
	});

	test("keeps review and sync once connected", () => {
		expect(ribbonAction(connected())).toBe("review");
		expect(ribbonLabel(connected())).toBe(STRINGS.ribbonTitle);
	});
});
