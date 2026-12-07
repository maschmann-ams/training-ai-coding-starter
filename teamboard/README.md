# TeamBoard – Übungsordner

Fiktiver Aufgabenservice für die Übungen aus `../04-uebungsmaterial.md`. Kopiere den Ordner an einen isolierten Ort außerhalb eines Kundenprojekts und öffne ihn dort.

| Datei | Zweck |
| --- | --- |
| `api.py`, `service.py`, `validation.py` | Code mit einem absichtlichen Fehler |
| `test_service.py` | vorhandener, unvollständiger Test |
| `AGENTS.md` | Projektanweisungen; geladen von OpenCode, Copilot CLI und – je nach Version – VS Code |
| `.github/copilot-instructions.md` | verweist für Copilot-Oberflächen auf `AGENTS.md` |
| `opencode.jsonc` | Schulungsrechte für OpenCode: Rückfrage vor Änderungen und Shell, harte Sperren für `git push`, `~/.ssh` und MCP |
| `.opencode/agents/reviewer.md` | Review-Subagent ohne Schreib- und Shell-Rechte (OpenCode) |
| `.agents/skills/review-zettel/SKILL.md` | Skill für den Review-Zettel (OpenCode und Copilot) |

Tests, falls Python und pytest vorhanden sind:

```bash
python -m pytest -q
```

Copilot in OpenCode verbinden: Starte OpenCode, wähle `/connect` → **GitHub Copilot** und melde Dich per Gerätecode an. Wähle danach mit `/models` ein Modell. Nutze OpenCode nur mit Freigabe Deiner Organisation.
