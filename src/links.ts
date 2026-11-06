export const APP_ORIGIN = "https://app.dm-kit.com";
export const WEBSITE_ORIGIN = "https://dm-kit.com";
export const SYNC_DEEP_LINK = "/notes-memory-v1?sync=obsidian";

export type WelcomeLinkId =
	| "create_account"
	| "get_connection_string"
	| "statblock_maker"
	| "what_is_dm_kit";

const UTM_SOURCE = "obsidian";
const UTM_MEDIUM = "plugin";
const UTM_CAMPAIGN = "onboarding";
const SURFACE = "obsidian_plugin";

function tag(url: URL, id: WelcomeLinkId): URL {
	url.searchParams.set("utm_source", UTM_SOURCE);
	url.searchParams.set("utm_medium", UTM_MEDIUM);
	url.searchParams.set("utm_campaign", UTM_CAMPAIGN);
	url.searchParams.set("utm_content", id);
	return url;
}

function appUrl(id: WelcomeLinkId): URL {
	const url = tag(new URL("/auth", APP_ORIGIN), id);
	url.searchParams.set("dmk_cta", id);
	url.searchParams.set("dmk_surface", SURFACE);
	return url;
}

export function welcomeLink(id: WelcomeLinkId): string {
	if (id === "statblock_maker") {
		const url = appUrl(id);
		url.searchParams.set("guest", "statblockcreator");
		return url.toString();
	}
	if (id === "what_is_dm_kit") {
		return tag(new URL("/en/", WEBSITE_ORIGIN), id).toString();
	}
	const url = appUrl(id);
	url.searchParams.set("redirectTo", SYNC_DEEP_LINK);
	return url.toString();
}
