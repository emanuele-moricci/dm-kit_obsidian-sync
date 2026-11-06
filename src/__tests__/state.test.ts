import { describe, expect, test } from "vitest";
import { defaultData, normalizeData } from "../state";

describe("normalizeData welcomeShown", () => {
	test("a fresh install has not seen the welcome yet", () => {
		expect(defaultData().welcomeShown).toBe(false);
		expect(normalizeData(null).welcomeShown).toBe(false);
		expect(normalizeData({}).welcomeShown).toBe(false);
	});

	test("an upgrade from 0.2.x without a connection is welcomed once", () => {
		expect(normalizeData({ expanded: [] }).welcomeShown).toBe(false);
	});

	test("an already connected vault never gets the welcome", () => {
		const data = normalizeData({
			connection: { url: "https://example.convex.site" },
		});
		expect(data.welcomeShown).toBe(true);
	});

	test("the persisted flag wins and junk values are ignored", () => {
		expect(normalizeData({ welcomeShown: true }).welcomeShown).toBe(true);
		expect(normalizeData({ welcomeShown: "yes" }).welcomeShown).toBe(false);
	});
});
