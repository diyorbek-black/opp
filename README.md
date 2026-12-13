# Desktop\skills — o‘rnatilgan skillar va animatsiya steki

Bu papka OpenCode uchun yagona skill manbai. Global config bevosita shu papkadagi faylga
bog‘langan (hardlink), ya’ni **nusxa emas, aynan shu fayl**:

```json
// ~/.config/opencode/opencode.json  ==  Desktop\skills\opencode.json
"skills": ["C:\\Users\\user\\Desktop\\skills"]
```

## Tuzilma

```
Desktop\skills\
├── opencode.json              # global config (hardlink: ~/.config/opencode/opencode.json)
├── components.json            # React Bits registry
├── mcp\                       # MCP hujjati + config bloklari
├── lenis-gsap-sync.tsx        # Lenis + GSAP ScrollTrigger (React)
├── lenis-gsap-sync.js         # Lenis + GSAP ScrollTrigger (framework-agnostik)
├── prompt-library\            # 3 259 prompt + 267 pattern + skriptlar (skill + data)
├── fabric-pattern\  gsap-*\   # skillar
├── <19 Anthropic skill>\      # docx, pdf, pptx, xlsx, ...
├── <328 ECC skill>\           # ecc/skills dan ko‘chirilgan
├── ecc\                       # affaan-m/ecc to‘liq arxivi (plugins, commands, tools)
├── gsap-skills\               # greensock/gsap-skills arxivi
└── game-studios\              # Claude-Code-Game-Studios loyiha shabloni
```

**Jami: 362 ta skill papkasi** (`SKILL.md` bilan).

---

## 1. Animatsiya steki (yangi)

| Nima | Fayl / joy | Izoh |
|---|---|---|
| GSAP official skills | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-frameworks`, `gsap-performance`, `gsap-utils` | `greensock/gsap-skills` dan, 8 ta |
| GSAP manba arxivi | `gsap-skills\` | README, examples, assets |
| Lenis + GSAP boilerplate | `lenis-gsap-sync.tsx`, `lenis-gsap-sync.js` | `autoRaf:false` + `gsap.ticker` + `lagSmoothing(0)` |
| React Bits registry | `components.json` | `@react-bits` → `https://reactbits.dev/r/{name}.json` |
| shadcn MCP | `opencode.json` → `mcp.servers.shadcn` | `npx -y shadcn@latest mcp`, tekshirilgan (7 tool) |

### Boilerplate ishlatish

```tsx
import { useLenisScroll } from './lenis-gsap-sync';
const lenis = useLenisScroll();            // cleanup avtomatik
lenis.current?.scrollTo('#pricing');
```

```js
import { initLenisGSAP } from './lenis-gsap-sync.js';
const smooth = initLenisGSAP();            // destroy() bilan tozalanadi
```

Kalit qadamlar: Lenis `autoRaf: false` → `gsap.ticker.add(t => lenis.raf(t*1000))` →
`gsap.ticker.lagSmoothing(0)` → `lenis.on('scroll', ScrollTrigger.update)`.
`destroy()` da ticker, listener, ScrollTrigger — hammasi tozalanadi (leak yo‘q).

### React Bits komponentini olish

```bash
npx shadcn@latest add @react-bits/Aurora-JS-TS   # registry components.json dan olinadi
```

## 2. Skill guruhlari

| Guruh | Soni | Manba |
|---|---|---|
| Anthropic rasmiy | 19 | `anthropics/skills` |
| GSAP official | 8 | `greensock/gsap-skills` |
| ECC (Everything Claude Code) | 328 | `affaan-m/ecc` |
| Lokal (prompt-library, fabric-pattern) | 2 | shu papkada yaratilgan |
| Avvalgi (godogen, sprite-gen, unity-mcp, blender-to-unity) | 5 | o‘z skillaringiz |

ECC to‘qnashuvi: uning `design-system` skilli loyihaning `design-system` skillini bosib qolgan edi —
`ecc-design-system` ga qayta nomlandi, endi loyiha versiyasi ustun.

## 3. MCP serverlar (`mcp\`)

`mcp-servers.md` (to‘liq hujjat), `claude-mcpServers.json`, `opencode-mcp-servers.json`.

| Server | Holat |
|---|---|
| `filesystem`, `memory`, `sequential-thinking`, `git`, `fetch`, `time` | 6/6 `initialize` PASS |
| `shadcn` | PASS (7 tool), React Bits komponentlarini qidiradi/oladi |

## 4. Prompt kutubxonasi

```
prompt-library\
├── SKILL.md, prompt_find.py, fabric_pattern.py
├── awesome-chatgpt-prompts\prompts.csv   # 3 259 prompt
└── fabric-patterns\<267 pattern>\system.md
```

```bash
python Desktop\skills\prompt-library\prompt_find.py --act "Linux Terminal"
python Desktop\skills\prompt-library\fabric_pattern.py --show analyze_claims
```

## 5. Claude Code tomoni

| Joy | Nima |
|---|---|
| `~/.claude/skills\` | 21 skill (19 rasmiy + prompt-library + fabric-pattern) |
| `~/.claude/prompt-library\` | kutubxona nusxasi |
| `~/.claude.json` → `mcpServers` | 6 MCP server |
| `~/.claude.json.bak-20261213` | config zaxirasi |

## 6. Vositalar (papka tashqarisida)

| Vosita | Joy |
|---|---|
| Godot 4.8 | `C:\Users\user\Tools\Godot\godot.exe` |
| FFmpeg | `C:\Users\user\Tools\FFmpeg\ffmpeg.exe` |
| uv / uvx | `C:\Users\user\Tools\uv\uv.exe` |

## Qaytarish

- `opencode.json` hardlink: `~/.config/opencode/opencode.json.bak-20261213` dan tiklash.
- Skillni o‘chirish: papkani o‘chirish yoki `skills` ro‘yxatidan chiqarish.
- ECC arxivi: `ecc\` ichida `install.ps1`, `agent-sort`, `configure-ecc` skillari bor.

## Tekshiruv (2026-12-13)

- 362 skill papkasi, hammasida `SKILL.md`.
- GSAP 8/8 skill yuklandi; `gsap-scrolltrigger`, `gsap-react` ishlaydi.
- shadcn MCP: `initialize` PASS, 7 tool.
- `components.json` va `opencode.json` — Desktop\skills ichida, global faqat hardlink.
- Lenis boilerplate: React va vanilla versiyalari, cleanup bilan.
