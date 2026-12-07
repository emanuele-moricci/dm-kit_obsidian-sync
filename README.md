# DM Kit Sync

Run the table from your notes. DM Kit Sync sends the notes you choose from your Obsidian vault to [DM Kit](https://dm-kit.com/en/?utm_source=obsidian&utm_medium=plugin&utm_campaign=onboarding&utm_content=readme_intro), a toolkit for Dungeon Masters.

## Why connect

- Link your notes to NPCs, statblocks and initiative, so the table runs from your prep.
- Ask your notes: an optional feature that answers only from what you wrote and points to the source note.
- Your vault stays yours: sync is one-way (Obsidian to DM Kit), manual, and only the notes you choose leave it.

## Talk to the dev

I'm Ema, I build DM Kit Sync on my own, and I run a weekly game too. I'd love to hear how you run yours: how your vault is organised, what you open at the table, and what you'd change in the plugin. Say hi in [Discussions](https://github.com/emanuele-moricci/dm-kit_obsidian-sync/discussions), even if you never connect.

## How to link

1. Create a free [DM Kit account](https://app.dm-kit.com/auth?utm_source=obsidian&utm_medium=plugin&utm_campaign=onboarding&utm_content=readme_create_account&redirectTo=%2Fnotes-memory-v1%3Fsync%3Dobsidian). It takes about a minute. Want to look around first? Try the [free statblock maker](https://app.dm-kit.com/auth?guest=statblockcreator&utm_source=obsidian&utm_medium=plugin&utm_campaign=onboarding&utm_content=readme_statblock_maker), no sign-up needed.
2. In DM Kit, open **Notes Memory → Add notes → Sync with an App** and create a connection. Copy the connection string (shown once). The link in step 1 opens that dialog for you.
3. In Obsidian, open **Settings → DM Kit Sync**, paste the string and press **Connect**.
4. Choose the notes to sync, then run **Review & sync**.

Not connected yet? The plugin settings walk you through the same three steps in a short card, and the ribbon icon opens it.

## Requirements

- Obsidian 1.11.4 or newer, desktop only.
- A free [DM Kit](https://dm-kit.com) account. The plugin does nothing without one.

## Install

Open **Settings → Community plugins**, search for **DM Kit Sync**, install and enable it.

To try a build by hand, copy `main.js`, `manifest.json` and `styles.css` from a [release](https://github.com/emanuele-moricci/dm-kit_obsidian-sync/releases) into `<vault>/.obsidian/plugins/dm-kit-sync/`.

## Choose what to sync

The settings page shows your vault as a tree. Check the folders and notes you want in DM Kit. New notes inside a checked folder are included automatically. Unchecking a note removes it from DM Kit after you review the sync.

## Sync

Run **Review & sync** from the command palette or the ribbon icon. The plugin lists what is new, changed, skipped and what would be removed. Removals need your explicit confirmation, and removing many notes at once asks you to type the number. **Show sync status** reports storage use and indexing errors.

## Privacy and network use

- Only the Markdown notes you select are uploaded, over HTTPS, to your DM Kit account.
- The connection key is stored in Obsidian's secret storage, never in your vault or in plugin settings.
- The plugin never reads files outside your vault and never syncs on its own.
- No dynamic ads, no analytics and no telemetry in the plugin. See **What the plugin shows** below.
- Disconnect in Obsidian to forget the key. Revoke or delete the connection in DM Kit to cut access.

## What the plugin shows

- While a vault is not connected, the settings page shows a short getting-started card, and a vault that is not connected sees one notice with an **Open settings** button the first time Obsidian opens with the plugin on. Connected vaults never see either.
- Both are static text and links to dm-kit.com and app.dm-kit.com. The plugin makes no network request to show them. A link only loads when you click it, in your browser, and carries `utm_` tags so DM Kit can count visits that come from the plugin.
- A free DM Kit account is required to connect and sync. The card and the guest statblock maker link are available before you create one.

## Limits

- Markdown notes up to 2 MB each, up to 2000 selected notes per sync.
- Your DM Kit storage allowance applies to synced notes.
- Large vaults sync in small batches with automatic retries. A note the server keeps rejecting is skipped and reported, and the rest still syncs.

## Development

```bash
npm install
npm run dev      # rebuild main.js on change
npm run build    # production build
npm test
npm run typecheck
```

Copy the build output into `<vault>/.obsidian/plugins/dm-kit-sync/` (or symlink the folder) and reload the plugin.

## Support

- Questions, ideas and how you use the plugin: [Discussions](https://github.com/emanuele-moricci/dm-kit_obsidian-sync/discussions).
- Bug reports: [open an issue](https://github.com/emanuele-moricci/dm-kit_obsidian-sync/issues).
- Everything else: [dm-kit.com](https://dm-kit.com).

## License

[MIT](LICENSE) © DM Kit
