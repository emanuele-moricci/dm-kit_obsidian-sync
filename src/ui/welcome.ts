import type { PluginData } from "../state";
import { STRINGS } from "../strings";

export type RibbonAction = "review" | "settings";

export function shouldShowWelcomeNotice(data: PluginData): boolean {
	return data.connection === null && !data.welcomeShown;
}

export function ribbonAction(data: PluginData): RibbonAction {
	return data.connection ? "review" : "settings";
}

export function ribbonLabel(data: PluginData): string {
	return data.connection
		? STRINGS.ribbonTitle
		: STRINGS.welcome.ribbonDisconnected;
}
