# MCP serverlar (global)

O‘rnatilgan: 2026-12-12. Manba: https://github.com/modelcontextprotocol/servers

| Server | Buyruq | Vazifasi |
|---|---|---|
| filesystem | `node .../@modelcontextprotocol/server-filesystem/dist/index.js <Documents> <Project>` | Fayl tizimi: Documents + Project (o‘qish/yozish) |
| memory | `node .../@modelcontextprotocol/server-memory/dist/index.js` | Bilim grafi xotirasi (entities/relations) |
| sequential-thinking | `node .../@modelcontextprotocol/server-sequential-thinking/dist/index.js` | Bosqichma-bosqich fikrlash |
| git | `uvx mcp-server-git` | Git: joriy repo yoki tool ichida berilgan `repo_path` |
| fetch | `uvx mcp-server-fetch` | URL → markdown (internet o‘qish) |
| time | `uvx mcp-server-time` | Vaqt / vaqt zonasi hisoblari |

npm serverlar **global** o‘rnatilgan: `@modelcontextprotocol/server-filesystem`, `server-memory`,
`server-sequential-thinking` (`C:\Users\user\AppData\Roaming\npm\node_modules\@modelcontextprotocol\`).
Python serverlari `uvx` orqali birinchi ishga tushishda o‘zini o‘zi o‘rnatadi (`mcp-server-git`, `mcp-server-fetch`, `mcp-server-time`).

## Qayerda yozilgan

- **Claude Code:** `~/.claude.json` → `mcpServers` (user scope).
- **OpenCode:** `~/.config/opencode/opencode.json` → `mcp.servers`.

## Boshqarish

- Claude Code: `claude mcp list`, `claude mcp remove <nom>` (CLI o‘rnatilgach).
- OpenCode: `opencode.json` dagi yozuvni o‘chirish yoki `"enabled": false` qilish.
- Zaxira: `~/.claude.json.bak-20261212`, `~/.config/opencode/opencode.json.bak-20261212`.

## Ruxsat doiralari

- `filesystem` faqat `C:\Users\user\Documents` va `C:\Users\user\Documents\Default Project` ni ko‘radi.
- `git` serveri joriy ish papkasi yoki tool argumentidagi `repo_path` bilan ishlaydi.
  Bu loyiha hozircha Git repo emas — `git init` qilinmaguncha git tool'lari xato qaytaradi.
- `fetch` internetdan o‘qiydi (yozmaydi).

## Ataylab qo‘shilmagan

- `everything` — demo server, shovqinli: `npx -y @modelcontextprotocol/server-everything`.
- `github`, `slack`, `postgres`, `sqlite`, `brave-search`, `puppeteer` — API kalit yoki DB talab qiladi;
  kerak bo‘lganda alohida qo‘shiladi (`.claude/docs/` emas, shu faylga yozib qo‘yish tavsiya etiladi).
