# PRC LLMs.txt (`@prc/llms-txt`)

Serves the site-wide `/llms.txt` index for AI agents and its settings screen. Administrators edit the content, and other PRC plugins add sections and resources.

## Code map

- Bootstrap: `prc-llms-txt.php`, then `includes/class-bootstrap.php`. `client-mu-plugins/content-for-agents.php` loads the plugin.
- PHP: `includes/`. JavaScript: `src/settings/` (the settings screen).
- REST: `includes/class-settings.php` (`prc-llms-txt/v1/settings`, needs `manage_options`)
- Depends on: the VIP Content for Agents plugin (not in this repo)
- Used by: `prc-staff-bylines`, `prc-datasets` and `prc-pdf-extraction` (sections), `prc-religious-landscape-study` and `prc-religious-projections` (resource blocks)

## Rules: do not break

- Content for Agents must load first. `prc-llms-txt.php` stops when `CONTENT_FOR_AGENTS_FILE` is not defined. The loader in `client-mu-plugins/content-for-agents.php` runs on `muplugins_loaded` at 6 and loads the base plugin, then this one.
- `prc-llms-txt.php` loads its classes when the file is included, not on a hook. `prc-staff-bylines` and `prc-pdf-extraction` check for the `LLMs_Txt` class while they load. If the class loads later, their sections do not appear.
- `includes/class-llms-txt.php` serves the exact path on `parse_request` at priority 0. It uses no rewrite rule, because plugins that code loads on VIP get no activation hook to flush rules.
- `can_cache_discovery()` in `includes/class-llms-txt.php` decides if the response is public. It is false for logged-in users, and for all requests when any code hooks `content_for_agents_can_serve_markdown`. The response is then `private, no-store`.
- After you change index content in code, call `Llms_Txt_Cache_Invalidator::purge_cache()` in `includes/class-llms-txt-cache-invalidator.php`. It clears the object cache and the edge cache together. Saving a post clears them only when its post type supports `content-for-agents-llms-txt`.
- A section on `content_for_agents_llms_txt_sections` needs `slug`, `title` and a `links` array. The first section with a slug wins, and later ones with the same slug are dropped.
- Settings are in the `prc_llms_txt_settings` option. Until the first save, `get_stored_settings()` in `includes/class-settings.php` reads two older option names. Read through that method, or curated content can look empty.

## Test

- E2E (dev-env must run): `npx playwright test tests/prc-llms-txt/e2e`
- Build: `npx turbo build --filter=@prc/llms-txt`
- Add a changeset (`npx changeset`) when you change source files.

## Docs

- Developer docs: `docs/plugins/prc-llms-txt/`
- User guide: https://docs.pewresearch.org/plugins/prc-llms-txt/user-guide/ (`docs/plugins/prc-llms-txt/user-guide.md`)
