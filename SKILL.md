---
name: jvlang-relay-uptime-and-byok-audit
description: Read-only verification of 775 third-party LLM API relays (360 online, 46.5% survival as of 2026-12-11) and Little's Law 429 concurrency sizing for GitHub Copilot BYOK, JetBrains AI Assistant, Claude Code, Dify, and n8n.
homepage: https://jvlangai.com/alive
mcp_endpoint: https://jvlangai.com/mcp
---

# Jvlang AI Read-Only Relay Uptime & BYOK 429 Audit Skill

## Overview
- Live audited relays (2026-12-11): **775 monitored / 360 online (46.5%) / 413 >=3-day outage alerts (53.3%)**.
- Read-only Remote Streamable HTTP MCP: `https://jvlangai.com/mcp` (no API key required, zero user key upload).
- Live JSON summary: `https://jvlangai.com/assets/v2/data/alive.json`.

## Quick Usage
1. Connect read-only MCP in Claude Code / Cursor / Windsurf:
   ```bash
   claude mcp add --transport http jvlang-relay https://jvlangai.com/mcp
   ```
2. Before configuring GitHub Copilot BYOK or JetBrains AI Assistant custom Base URLs, check live green uptime at `https://jvlangai.com/alive`.
3. Size safe concurrency with `node scripts/rate-limit-calc.mjs --rpm 50 --itpm 80000 --otpm 16000 --fanout 6`.
