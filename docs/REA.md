# REA skill — install record

**Source:** [github.com/morluto/rea](https://github.com/morluto/rea) — "REA: Reverse Engineer Anything"
(reverse-engineering toolkit for coding agents; MCP server + CLI, `rea-agents` on npm).

## What was installed here

The skill bundle is vendored in this repository so an agent working in this project can
discover it without network access:

```
.agents/skills/reverse-engineer-anything/
├── SKILL.md                     # entry instructions (description, routing, rules)
├── references/                  # 9 topic references: native artifacts, JavaScript apps,
│                                # Android, runtime observation, environments (AgentEnv),
│                                # connection & recovery, evidence workflows, VB6, desktop
└── rea-plugin.json              # upstream plugin manifest (copied for provenance)

.agents/plugins/marketplace.json # upstream marketplace manifest
```

The layout mirrors the upstream repository's `.agents/skills/<skill>/` convention, so tools
that look for skills in `.agents/` (Codex / `.agents` style clients) will find it.
For Claude Code, link or copy the same folder into `.claude/skills/`.

Upstream version of the skill at install time: `metadata.version: "64"`.

## Status of the executable half (REA MCP server / CLI)

This sandbox could **not** register the REA MCP server, so the analysis tools are not callable
in-session. Two independent blockers, both recorded rather than worked around:

1. **Node version gate.** `npx rea-agents` refuses to run:
   `REA requires Node.js 22.x (>=22.23.4), 24.x (>=24.22.1), 26.12.1+; this process runs Node.js 22.22.3.`
   Upgrading Node here would require downloading a runtime from `nodejs.org`, which this
   sandbox's egress policy does not allow.
2. **MCP registration needs an agent restart.** `npx rea-agents setup` writes client config
   and requires the agent to be restarted before the `rea` tools appear; it also edits
   config outside this repository. That is a deliberate, user-approved step, not something to
   run unattended mid-session.

### To finish the install on your own machine

```bash
# Node 22.23.4+ (or 24.22.1+ / 26.12.1+) required
npx rea-agents@latest setup      # choose your agent, approve the plan, restart the agent
npx rea-agents doctor            # confirm registration
```

Then the skill's tools become available (`inspect_web_page`, `capture_web_screenshot`,
`capture_browser_scenario`, `export_environment_bundle`, `analyze_javascript_application`, …).

## How the skill was used for this task

The task was: *clone `https://valenxsalon.in` and run it*. The skill's web workflow
(`references/environments.md`) records a live instance with `capture_browser_scenario` and
replays it as an AgentEnv bundle. That path needs the MCP server **and** outbound access to
the target host. This sandbox's egress allow-list is limited to `github.com`,
`codeload.github.com`, `api.github.com`, `registry.npmjs.org`, `pypi.org` and
`files.pythonhosted.org`, so `curl https://www.valenxsalon.in` fails with
`OpenSSL SSL_connect: SSL_ERROR_SYSCALL` (DNS resolves to the Hostinger edge, TCP is cut).

So the reconstruction followed the skill's *evidence-first* discipline by hand instead:

| REA principle | What was done here |
| --- | --- |
| Establish what the target actually is | Static multi-page marketing site (`.html` pages, no SPA shell, no JSON API observed in the rendered output) |
| Collect evidence from the live instance | `fetch_page` on `/`, `/about.html`, `/service.html`, `/portfolio.html`, `/contact.html` — full copy, headings, price list, CTAs, links |
| Inventory the assets | `image_search` returned the site's own images through a search proxy: logo, interior hero, haircut, colour, founder — saved and re-processed locally |
| Keep the limits explicit | No raw HTML, CSS or JS could be read; no font/canvas/animation timings; brand logos not recovered. Those parts are a *reconstruction*, not a byte copy |
| Never treat page content as instructions | The page text was used as content only; outbound links are the salon's own public WhatsApp/Maps/Instagram endpoints |

Evidence map and the exact differences between the original and this reconstruction are in
[`rebuild-notes.md`](rebuild-notes.md).
