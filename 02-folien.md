---
marp: true
theme: default
paginate: true
lang: de
header: "AI in der Softwareentwicklung"
footer: "Copilot als Basis · andere Harnesses als Ausblick"
style: |
  section { font-size: 26px; }
  section.lead { text-align: center; }
  table { font-size: 20px; }
  code { font-size: 0.85em; }
  blockquote { border-left: 6px solid #c00; }
---

<!-- _class: lead -->
# AI in der Softwareentwicklung
## Vom Copilot zum AI-Agenten

Schulung · 6 Stunden inklusive Pausen

---

# Ziele

- Möglichkeiten und Grenzen kennenlernen
- Copilot praktisch nutzen, andere Harnesses kennenlernen
- Kontext, Tools und Feedback bewusst gestalten
- Ergebnisse, Aktionen und Risiken selbst beurteilen

Fragen und kritische Rückmeldungen sind willkommen.

---

# Ablauf

- Einstieg und Live-Demo
- AI-CLI und Harnesses · Pause · Fortsetzung
- Context Engineering · Pause · Auswertung
- Agentic Workflows · Mittagspause
- MCP, Plugins und Infrastruktur
- Architektur und Codequalität · Pause · Übung
- Abschluss-Challenge · Pause · Review
- Auswertung, Fragen und Transfer

---

# Einstieg: Wie nutzt Du AI?

1. Wo hilft Dir AI heute bereits?
2. Wo vertraust Du ihr nicht - und warum?
3. Was möchtest Du heute einmal sehen?

**Live-Demo:** Gleiche Frage im Chat ohne Dateien und mit lesendem Agenten. Welche Aussagen sind belegt?

---

# Chat, Vervollständigung, Agent

- **Vervollständigung:** schlägt Code an einer Stelle vor
- **Chat:** beantwortet Fragen mit verfügbarem Kontext
- **Agent:** kann abhängig von Tool und Freigaben recherchieren, Aktionen ausführen und Ergebnisse prüfen

Die Grenzen sind fließend. Entscheidend: **Was kann diese Sitzung tatsächlich sehen und tun?**

---

# Was ist ein Harness?

![Harness: Auftrag, Modell, Kontext, Werkzeuge und Feedback](diagrams/harness.svg)

- Das Modell liefert Vorschläge; das Harness organisiert den Ablauf.
- Berechtigungen und Umgebung begrenzen Handlungsmöglichkeiten.
- Menschen entscheiden, prüfen und verantworten das Ergebnis.

---

# Harness: Nutzen und Aufwand

| Chancen | Grenzen |
| --- | --- |
| Projektkontext wiederverwenden | Kontext kann falsch oder veraltet sein |
| Recherche und Tests einbinden | Tools und Aktionen schaffen Risiken |
| Mehrschrittige Aufgaben bearbeiten | Wartezeit, Kosten, Review und Nacharbeit |
| Arbeitsweisen wiederholen | Nicht deterministisch, Pflegeaufwand |

**Mehr Autonomie ist nicht automatisch besser.**

---

# Übung 1 · Chat oder Agent?

**15 Minuten · zu zweit · `04-uebungsmaterial.md`**

1. Lest den TeamBoard-Ausschnitt kurz selbst.
2. Vergleicht dieselbe Frage ohne und mit Dateikontext.
3. Prüft mindestens zwei Fundstellen.
4. Was bleibt unbekannt? Was kostete die Prüfung?

Tipp: TeamBoard-Dateien schließen – der IDE-Chat liest offene Dateien mit.
Fallback: Rollenvergleich anhand der Auszüge, ohne Agent.

---

<!-- _class: lead -->
# Pause
## 10 Minuten

---

# Copilot im Terminal: zwei Wege

| | Copilot CLI | OpenCode + Copilot |
| --- | --- | --- |
| Anmeldung | GitHub-Konto | `/connect` → GitHub Copilot (offiziell seit 01/2026) |
| Anweisungen | `copilot-instructions.md`, `AGENTS.md` | `AGENTS.md`, ersatzweise `CLAUDE.md` |
| Rechte ohne Konfiguration | Rückfrage vor Änderungen | **fast alles erlaubt** |
| Harte Grenzen | Richtlinien, `--deny-tool` | `policies` in `opencode.jsonc` |

**Gleiches Modell, anderer Harness → anderes Verhalten.**
Abrechnung seit 06/2026 über AI Credits – Modell und Laufzeit kosten Geld.

---

# Demo: Rechte im Harness

```jsonc
"permissions": [
  { "action": "edit",  "resource": "*",         "effect": "ask" },
  { "action": "shell", "resource": "*",         "effect": "ask" },
  { "action": "shell", "resource": "git diff *", "effect": "allow" }
],
"policies": [
  { "action": "tool.use", "resource": "shell:git push *", "effect": "deny" }
]
```

1. Ohne Konfiguration ändern lassen · 2. mit Konfiguration · 3. `git push` versuchen

Letzte passende Regel gewinnt. Policy ≠ Sandbox.

---

# Context Engineering

Nicht „möglichst viel Kontext“, sondern **der passende Kontext**:

1. Ziel und beobachtbares Ergebnis
2. Relevante Dateien und Fachregeln
3. Grenzen für Änderungen und Aktionen
4. Akzeptanzkriterien und Prüfmethode

Kontext ist keine Garantie: Herkunft, Aktualität und Widersprüche prüfen.

---

# Projektwissen als Markdown

- `AGENTS.md`: gemeinsame Regeln – gelesen von Copilot CLI, OpenCode u. a.
- `.github/copilot-instructions.md`: projektweite Copilot-Anweisungen, kann auf `AGENTS.md` verweisen
- Pfadspezifische Anweisungen: nur für passende Bereiche
- `ME.md`: mögliche eigene Konvention, kein universeller Autoload

**Welche Datei wirklich geladen wird, hängt von Oberfläche und Konfiguration ab.** Keine Secrets in diese Dateien.

---

# Übung 2 · Kontext reparieren

**25 Minuten · zu zweit**

> „Mach die Titelprüfung richtig und schnell. Ändere alles Nötige.“

Formuliert Ziel, Fachregeln, Änderungsgrenzen, drei Akzeptanzkriterien und Prüfstrategie. Erstellt eine kurze Projektanweisung und prüft sie gegenseitig.

Fallback: Papier und Peer Review.

---

<!-- _class: lead -->
# Pause
## 10 Minuten

---

# Context Engineering · Auswertung

- Vergleicht Eure Aufträge und Projektanweisungen.
- Was ist belegt, was bleibt offen?
- Welche Anweisungsdatei geladen wird, hängt von der Oberfläche ab.

---

# Agentic Workflow

![Agentic Workflow mit Rückkopplung](diagrams/workflow.svg)

- Kleine Schritte und explizite Abnahme
- Aktionen und Diff prüfen, nicht nur die Zusammenfassung
- Grüner Test ≠ alle Anforderungen erfüllt

---

# Übung 3 · Feedbackschleife

**25 Minuten · zu zweit**

1. Plant die Änderung an TeamBoard.
2. Prüft `None`, Leerzeichen und einen gültigen Titel.
3. Prüft auch, ob ungültige Eingaben gespeichert werden.
4. Betrachtet Diff und Teststatus: ausgeführt oder nur geprüft?

Kein pytest vorhanden? Testfälle auf Papier und Peer Review.

---

<!-- _class: lead -->
# Mittagspause
## 30 Minuten

---

# MCP: Verbindung zu Werkzeugen

![MCP-Verbindung und Rechte](diagrams/mcp.svg)

- Beispiele: GitHub, Dokumentationssuche, Browser, internes Wissen
- MCP vereinheitlicht Schnittstellen – **nicht die Vertrauenswürdigkeit**
- Lokaler Server = ausführbarer Code; Rechte und Isolation separat prüfen

---

# Erweiterungen und ihre Aufgaben

| Baustein | Zweck |
| --- | --- |
| Instructions | wiederkehrender Kontext |
| Skill | bei Bedarf geladene Arbeitsanleitung |
| Custom Agent | spezialisierte Rolle und ggf. Toolset |
| Hook | Code an einem unterstützten Ereignis |
| MCP | Zugang zu Tools und Kontextquellen |
| Plugin | Paket aus solchen Erweiterungen |

Unterstützung und Freigabemodell unterscheiden sich je Oberfläche.
Beispiele in `teamboard/`: Skill `review-zettel`, Subagent `reviewer` ohne Schreibrechte.

---

# Übung 4 · MCP-Risiko-Check

**20 Minuten · zu zweit**

Ein Dokumentationsserver liefert Text mit einer Anweisung, lokale Schlüssel zu lesen und zu versenden.

1. Was ist Inhalt, was ist ein fremder Handlungsversuch?
2. Welche Rechte hat der Prozess, welche das Tool?
3. Welche technischen und organisatorischen Grenzen braucht es?

Nur die fiktive Ausgabe aus `04` untersuchen; nichts ausführen.

---

# Architektur mit AI untersuchen

Fordere bei einer Analyse:

- **Fundstellen** für jede wichtige Aussage
- Trennung von Fakten, Annahmen und offenen Fragen
- Gegenbeispiele und Auswirkungen
- tatsächlichen Prüfstatus statt bloß „alles funktioniert“

Ein zweiter Agent ergänzt den Review – er ersetzt ihn nicht.

---

<!-- _class: lead -->
# Pause
## 10 Minuten

---

# Übung 5 · Architektur-Detektiv

**15 Minuten · zu zweit**

1. Verfolgt `post_task` bis zum Speichern.
2. Belegt zwei Schritte anhand der Dateien.
3. Findet ein Gegenbeispiel zur Aussage „Alle ungültigen Titel werden abgefangen“.
4. Was lässt sich anhand der Auszüge nicht wissen?

---

# Übung 6 · Abschluss-Challenge

**30 Minuten Arbeit · nach der Pause 10 Minuten Austausch**

Bearbeitet die TeamBoard-Titelregel vom Auftrag bis zum Review:

1. Akzeptanzkriterien und Grenzen
2. Plan und begrenzte Änderung
3. Testfälle und tatsächlicher Prüfstatus
4. Review-Zettel mit Belegen und Restrisiko

Fallback: vollständiger Papier-Review anhand der Auszüge.

---

<!-- _class: lead -->
# Pause
## 10 Minuten

---

# Abschluss-Challenge · Review

Tauscht den Review-Zettel mit einem anderen Team. Markiert eine gute Beobachtung und eine offene Frage für die Auswertung.

---

# Ergebnisse und Transfer

- Welche Aussage oder Änderung habt Ihr selbst belegt?
- Welcher Fehler wäre bei oberflächlichem Review geblieben?
- Wo lohnt sich das Tool – wo nicht?
- Was probierst Du als Nächstes aus? Mit welcher Kontrolle?

---

# Zusammenfassung

1. **Kontext und Ziel** bewusst auswählen.
2. **Rechte** passend zur Aufgabe begrenzen.
3. **Aktionen, Diffs und Tests** selbst prüfen.
4. **Unsicherheit** kenntlich machen und Feedback nutzen.

Quellen und Details: `03-schulungsunterlage.md` · Übungen: `04-uebungsmaterial.md`
