import { ButtonComponent } from "obsidian";
import { type WelcomeLinkId, welcomeLink } from "../links";
import { STRINGS } from "../strings";

export interface WelcomeCardActions {
	connect: (raw: string, button: ButtonComponent) => void;
}

function addStep(list: HTMLElement, position: number, title: string) {
	const item = list.createEl("li", { cls: "dmk-sync-welcome-step" });
	item.createSpan({
		cls: "dmk-sync-welcome-badge",
		text: String(position),
		attr: { "aria-hidden": "true" },
	});
	const body = item.createDiv({ cls: "dmk-sync-welcome-body" });
	body.createDiv({ cls: "dmk-sync-welcome-step-title", text: title });
	return body;
}

function addLinkButton(
	body: HTMLElement,
	label: string,
	id: WelcomeLinkId,
	primary: boolean,
) {
	const button = new ButtonComponent(body)
		.setButtonText(label)
		.onClick(() => window.open(welcomeLink(id), "_blank", "noopener"));
	if (primary) {
		button.setCta();
	}
}

function addPasteStep(
	list: HTMLElement,
	connect: WelcomeCardActions["connect"],
) {
	const body = addStep(list, 3, STRINGS.welcome.stepPasteTitle);
	body.createDiv({
		cls: "dmk-sync-muted",
		text: STRINGS.settings.connectionDesc,
	});
	const row = body.createDiv({ cls: "dmk-sync-welcome-row" });
	const input = row.createEl("input", {
		type: "password",
		cls: "dmk-sync-welcome-input",
		attr: {
			autocomplete: "off",
			placeholder: STRINGS.settings.connectionPlaceholder,
			"aria-label": STRINGS.settings.connectionName,
		},
	});
	const button = new ButtonComponent(row)
		.setButtonText(STRINGS.settings.connect)
		.onClick(() => connect(input.value, button));
	input.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			if (button.disabled) {
				return;
			}
			connect(input.value, button);
		}
	});
}

function addSecondaryLink(
	parent: HTMLElement,
	label: string,
	id: WelcomeLinkId,
) {
	parent.createEl("a", {
		text: label,
		href: welcomeLink(id),
		attr: { target: "_blank", rel: "noopener" },
	});
}

export function renderWelcomeCard(
	parent: HTMLElement,
	actions: WelcomeCardActions,
) {
	const text = STRINGS.welcome;
	const card = parent.createDiv({ cls: "dmk-sync-welcome" });
	card.createDiv({
		cls: "dmk-sync-welcome-title",
		text: text.title,
		attr: { role: "heading", "aria-level": "3" },
	});
	card.createEl("p", { cls: "dmk-sync-welcome-benefit", text: text.benefit });
	card.createEl("p", { cls: "dmk-sync-muted", text: text.trust });

	const steps = card.createEl("ol", { cls: "dmk-sync-welcome-steps" });
	addLinkButton(
		addStep(steps, 1, text.stepAccountTitle),
		text.stepAccountButton,
		"create_account",
		true,
	);
	const stringStep = addStep(steps, 2, text.stepStringTitle);
	stringStep.createDiv({ cls: "dmk-sync-muted", text: text.stepStringHint });
	addLinkButton(
		stringStep,
		text.stepStringButton,
		"get_connection_string",
		false,
	);
	addPasteStep(steps, actions.connect);

	const links = card.createDiv({ cls: "dmk-sync-welcome-links" });
	addSecondaryLink(links, text.statblockLink, "statblock_maker");
	addSecondaryLink(links, text.aboutLink, "what_is_dm_kit");
}
