# TeamBoard – Übungsordner

Fiktiver Aufgabenservice für die Übungen aus `../04-uebungsmaterial.md`. Kopiere den Ordner an einen isolierten Ort außerhalb eines Kundenprojekts und öffne ihn dort.

| Datei | Zweck |
| --- | --- |
| `api.ts`, `service.ts`, `validation.ts` | Code mit einem absichtlichen Fehler |
| `service.test.ts` | vorhandener, unvollständiger Test |
| `package.json`, `package-lock.json`, `tsconfig.json` | npm- und TypeScript-Setup |
| `AGENTS.md` | Projektanweisungen; geladen von OpenCode, Copilot CLI und – je nach Version – VS Code |
| `.github/copilot-instructions.md` | verweist für Copilot-Oberflächen auf `AGENTS.md` |
| `opencode.jsonc` | Schulungsrechte für OpenCode: Rückfrage vor Änderungen und Shell, harte Sperren für `git push`, `~/.ssh` und MCP |
| `.opencode/agents/reviewer.md` | Review-Subagent ohne Schreib- und Shell-Rechte (OpenCode) |
| `.agents/skills/review-zettel/SKILL.md` | Skill für den Review-Zettel (OpenCode und Copilot) |

## Setup und Tests

Voraussetzung: Node.js ab Version 24 und npm. Kopiert den Ordner an einen isolierten Ort und öffnet dort ein Terminal. Installiert Abhängigkeiten nur nach Freigabe und bei verfügbarem Netzwerk:

```bash
npm ci
npm run check
npm test
```

`npm run check` prüft die Typen. `npm test` übersetzt den Code nach `dist/` und führt den vorhandenen Test aus. Der Test ist absichtlich unvollständig. Ohne freigegebene Installation könnt Ihr die Codeauszüge und Testfälle gemeinsam lesen; gebt dann an, dass keine Tests ausgeführt wurden. OpenCode fragt auch vor `npm test` nach: Der Befehl führt das Projektskript aus, das zuvor geprüft werden muss.

Copilot in OpenCode verbinden: Starte OpenCode, wähle `/connect` → **GitHub Copilot** und melde Dich per Gerätecode an. Wähle danach mit `/models` ein Modell. Nutze OpenCode nur mit Freigabe Deiner Organisation.
