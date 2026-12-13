# Prompt Library (lokal, oflayn)

Ikki manba, 2026-12-12 da o‘rnatilgan. Internet kerak emas.

```
~/.claude/prompt-library/
├── prompt_find.py             # awesome-chatgpt-prompts qidiruvchisi
├── fabric_pattern.py          # fabric patterns qidiruvchisi
├── awesome-chatgpt-prompts/
│   ├── prompts.csv            # 3259 prompt (act,prompt,for_devs,type,contributor)
│   ├── ACTS.md                # nomlar katalogi, tur bo‘yicha
│   ├── README.md
│   └── LICENSE, LICENSE-CC0
└── fabric-patterns/
    ├── INDEX.md               # 267 pattern + bir qatorli tavsif
    └── <pattern>/system.md    # har bir patternning ko‘rsatmasi
```

## Tez ishlatish

```bash
python ~/.claude/prompt-library/prompt_find.py --list
python ~/.claude/prompt-library/prompt_find.py "ethereum"
python ~/.claude/prompt-library/prompt_find.py --act "Linux Terminal"
python ~/.claude/prompt-library/prompt_find.py --dev "sql"

python ~/.claude/prompt-library/fabric_pattern.py "claim"
python ~/.claude/prompt-library/fabric_pattern.py --show analyze_claims
```

## Skilllar (ikkala agentda ham)

- `prompt-library` — rol/persona promptlari va shablonlar.
- `fabric-pattern` — matnni qayta ishlash patternlari (summarize, extract_wisdom, analyze_claims, …).

Claude Code: `~/.claude/skills/` · OpenCode: `~/.config/opencode/skills/`

## Manbalar va litsenziyalar

- https://github.com/f/awesome-chatgpt-prompts — MIT + CC0
- https://github.com/danielmiessler/fabric — MIT
