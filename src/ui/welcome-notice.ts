import { ButtonComponent, Notice } from "obsidian";
import { STRINGS } from "../strings";

const WELCOME_NOTICE_MS = 15_000;

export function showWelcomeNotice(onOpenSettings: () => void) {
	const notice = new Notice("", WELCOME_NOTICE_MS);
	notice.messageEl.createDiv({ text: STRINGS.welcome.noticeText });
	const actions = notice.messageEl.createDiv({
		cls: "dmk-sync-notice-actions",
	});
	new ButtonComponent(actions)
		.setButtonText(STRINGS.welcome.noticeOpen)
		.setCta()
		.onClick(() => {
			notice.hide();
			onOpenSettings();
		});
}
