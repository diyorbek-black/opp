---
name: prompt-library
description: "Searches 3,259 ready-made role prompts (f/awesome-chatgpt-prompts) and 267 Fabric prompt patterns (danielmiessler/fabric), installed locally at ~/.claude/prompt-library. Use when the user wants a role/persona prompt (\"act as a...\"), a prompt template for writing/analysis/extraction, or asks to find, adapt or reuse a known prompt pattern."
---

# Prompt Library (local)

Two offline libraries, both under `~/.claude/prompt-library`:

| Library | What | Lookup |
|---|---|---|
| awesome-chatgpt-prompts | 3,259 role prompts (TEXT 2844 / STRUCTURED 394 / IMAGE 21) | `prompt_find.py` |
| fabric-patterns | 267 system prompts (analyze_claims, summarize, extract_wisdom, …) | `fabric-patterns/INDEX.md` |

Absolute base: `C:\Users\user\.claude\prompt-library` (Windows) / `~/.claude/prompt-library` (bash).

## Find an act prompt

```bash
python ~/.claude/prompt-library/prompt_find.py --list
python ~/.claude/prompt-library/prompt_find.py "ethereum"
python ~/.claude/prompt-library/prompt_find.py --dev "sql"
python ~/.claude/prompt-library/prompt_find.py --act "Linux Terminal"
python ~/.claude/prompt-library/prompt_find.py --random
```

`--act "<nom>"` prints the full prompt text. When `python` is not on PATH, use `py` (Windows) — same arguments.

Full catalog of names: `awesome-chatgpt-prompts/ACTS.md`. Raw data: `awesome-chatgpt-prompts/prompts.csv`
(columns `act,prompt,for_devs,type,contributor`).

## Rules

- **Do not dump** a whole prompt at the user unless they asked for it. Show the act name + first 2 lines, then offer the full text.
- **Adapt, don't paste:** when the user's task differs, keep the structure of the prompt but replace the role, constraints and output format with theirs.
- Prompts are third-party content (CC0/MIT). Keep the contributor column when you quote one in a deliverable.
- If nothing matches, say so and fall back to `fabric-pattern` or writing the prompt fresh.

## Using a result

1. Read the selected `prompt` value.
2. Rewrite it for the user's actual task (domain, tone, output schema).
3. Show the adapted prompt before using it for real work.
