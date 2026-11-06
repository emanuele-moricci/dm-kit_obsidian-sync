import { describe, expect, test } from "vitest";
import {
	APP_ORIGIN,
	SYNC_DEEP_LINK,
	WEBSITE_ORIGIN,
	type WelcomeLinkId,
	welcomeLink,
} from "../links";

const IDS: WelcomeLinkId[] = [
	"create_account",
	"get_connection_string",
	"statblock_maker",
	"what_is_dm_kit",
];

describe("welcomeLink", () => {
	test.each(IDS)("%s carries the onboarding UTM set", (id) => {
		const params = new URL(welcomeLink(id)).searchParams;
		expect(params.get("utm_source")).toBe("obsidian");
		expect(params.get("utm_medium")).toBe("plugin");
		expect(params.get("utm_campaign")).toBe("onboarding");
		expect(params.get("utm_content")).toBe(id);
	});

	test.each([
		"create_account",
		"get_connection_string",
	] as const)("%s lands on the Sync dialog after sign-in", (id) => {
		const url = new URL(welcomeLink(id));
		expect(url.origin).toBe(APP_ORIGIN);
		expect(url.pathname).toBe("/auth");
		expect(url.searchParams.get("redirectTo")).toBe(SYNC_DEEP_LINK);
		expect(url.searchParams.get("dmk_cta")).toBe(id);
		expect(url.searchParams.get("dmk_surface")).toBe("obsidian_plugin");
		expect(welcomeLink(id)).toContain(
			"redirectTo=%2Fnotes-memory-v1%3Fsync%3Dobsidian",
		);
	});

	test("the statblock link opens the guest editor without a sign-up", () => {
		const url = new URL(welcomeLink("statblock_maker"));
		expect(url.origin).toBe(APP_ORIGIN);
		expect(url.searchParams.get("guest")).toBe("statblockcreator");
		expect(url.searchParams.has("redirectTo")).toBe(false);
	});

	test("the about link goes to the website", () => {
		const url = new URL(welcomeLink("what_is_dm_kit"));
		expect(url.origin).toBe(WEBSITE_ORIGIN);
		expect(url.searchParams.has("dmk_cta")).toBe(false);
	});

	test("only https links to the two DM Kit hosts are produced", () => {
		for (const id of IDS) {
			const url = new URL(welcomeLink(id));
			expect(url.protocol).toBe("https:");
			expect([APP_ORIGIN, WEBSITE_ORIGIN]).toContain(url.origin);
		}
	});
});
