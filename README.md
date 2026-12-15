# PRC LLMs.txt

Serves the site-wide `/llms.txt` agent index for
[Content for Agents](https://github.com/Automattic/content-for-agents#readme)
on WordPress VIP, with a settings screen under **Settings → LLMs.txt**.

The base plugin serves individual Markdown documents. This plugin adds the index.
PRC plugins add their own sections through `content_for_agents_llms_txt_sections`.

## When it loads

Only where the Content for Agents integration is on. VIP enables it on hosted environments,
and `client-mu-plugins/content-for-agents.php` turns it on for local dev-envs. The loader
loads the base plugin, then this plugin, at `muplugins_loaded` priority 6. This plugin
stops when the base plugin is missing.

This plugin defines its classes when WordPress includes the file, not on `plugins_loaded`.
PRC plugins that load before it check for `PRC\Platform\Llms_Txt\LLMs_Txt` while WordPress
includes them.

## What it provides

| Area          | Behavior                                                                                                                                                                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Index         | Serves `/llms.txt`, advertises it on the front page and in `robots.txt`.                                                                                                                        |
| Settings      | Site summary, About links, categories, featured posts, and resources. Stored in `prc_llms_txt_settings`. The REST route is `prc-llms-txt/v1/settings`. Only administrators can read or save it. |
| Cache         | Caches the index in the `prc_llms_txt` group. Changes to settings, the site title, posts, or terms clear it.                                                                                    |
| Block context | Connects `content_for_agents_set_context` and `content_for_agents_clear_context` to `Block_Markdown_Registry`, so block callbacks can read the post being converted.                            |

The plugin keeps the `content_for_agents_llms_txt_sections`,
`content_for_agents_can_cache_llms_txt`, `content_for_agents_settings_defaults`, and
`content_for_agents_additional_resources_blocks` filters for PRC integrations.

## Where the PRC integrations live

Each PRC plugin keeps its Content for Agents code in one class,
`Content_For_Agents_Integration`, in `includes/class-content-for-agents-integration.php`.
See the [architecture page](../../docs/plugins/prc-llms-txt/architecture.md#integrations-by-plugin)
for what each plugin adds.

## Development

```bash
npx turbo build --filter=@prc/llms-txt
npm run start -w @prc/llms-txt
npm run typecheck -w @prc/llms-txt
```

The settings UI is in `src/settings/`. It builds to `build/settings/`.
