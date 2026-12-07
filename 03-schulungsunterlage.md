# AI in der Softwareentwicklung: Vom Copilot zum AI-Agenten

**Schulungsunterlage · Stand der Recherche: 07.12.2026** · Ergänzt `02-folien.md`, `04-uebungsmaterial.md` und den Übungsordner `teamboard/`.

## 1. Vom Vorschlag zum Agenten

Autovervollständigung schlägt Code vor. Ein Chat beantwortet Fragen anhand des verfügbaren Kontexts. Ein **Coding-Agent** kann außerdem Dateien lesen, suchen, Änderungen vorschlagen, Werkzeuge aufrufen und mit deren Ergebnissen weiterarbeiten. Welche Aktionen möglich sind, hängt vom Harness und Deinen Freigaben ab. Die Grenzen sind nicht scharf: Auch ein Chat kann Tools nutzen. Prüfe, **welche Informationen und Handlungsmöglichkeiten die jeweilige Sitzung hat**.

Ein Modell erzeugt Vorschläge. Das Harness organisiert Kontext, Tool-Schnittstellen, Ausführung, Zustand, Berechtigungen und Rückmeldungen. Als Denkmodell: **Agentisches System = Modell + Harness + Umgebung + menschliche Steuerung**. Produkte können diese Komponenten unterschiedlich aufteilen.

Beispiel: Du beauftragst den Agenten, den Weg einer Anfrage mit Fundstellen zu erklären. Er kann im Projekt suchen, Dateien lesen und eine Antwort zusammenstellen. Dabei kann er einen Pfad übersehen, einen dynamischen Aufruf falsch deuten oder eine Fundstelle falsch interpretieren. Prüfe wichtige Aussagen im Code.

### Vor- und Nachteile von Harnesses

| Chancen | Kosten und Grenzen |
| --- | --- |
| Wiederverwendbarer Projektkontext statt wiederholtem Copy-and-paste | Pflegeaufwand; widersprüchliche oder veraltete Anweisungen |
| Zugriff auf Suche, Tests und weitere Werkzeuge | Größere Angriffsfläche und mögliche unbeabsichtigte Aktionen |
| Mehrschrittige Aufgaben und Feedbackschleifen | Mehr Laufzeit, Kosten, komplexere Fehlersuche |
| Nachvollziehbare Tool-Ausgaben und Diffs – wenn verfügbar | Modelle sind nicht deterministisch; Protokolle können unvollständig sein |
| Spezialisierung und Delegation | Koordination, zusätzlicher Kontext und Review-Aufwand |

Ein Harness ersetzt weder fachliche Verantwortung noch eine technische Sicherheitsgrenze. Anweisungen erhöhen die Wahrscheinlichkeit erwünschten Verhaltens; Isolation, Berechtigungen und überprüfbare Gates begrenzen tatsächliche Handlungsmöglichkeiten. Mehr Regeln und Tools sind nicht automatisch besser. [1, 2]

## 2. Context Engineering

**Kontext** umfasst die Informationen, die dem Modell für eine Aufgabe zur Verfügung stehen: Auftrag, relevante Dateien, Projektanweisungen, Tool-Ausgaben, Gesprächsverlauf und gegebenenfalls Zusammenfassungen. **Context Engineering** bedeutet, diese Informationen gezielt auszuwählen, aktuell zu halten und bei Bedarf bereitzustellen. Ein großes Kontextfenster korrigiert keinen falschen oder irrelevanten Kontext.

### Vier Fragen für einen guten Auftrag

1. **Ziel:** Welches Problem und welches beobachtbare Ergebnis?
2. **Kontext:** Welche Dateien, Regeln und vorhandenen Beispiele sind relevant? Was ist unbekannt?
3. **Grenzen:** Was darf gelesen, geändert, ausgeführt oder ausdrücklich nicht getan werden?
4. **Abnahme:** Welche Fälle, Tests, Belege und Review-Ergebnisse sind erforderlich?

Beispiel: „Prüfe im fiktiven TeamBoard die Titelvalidierung. Ändere nur Validierung und zugehörige Tests. Ein Titel ist gültig, wenn er nach `trim()` nicht leer ist; speichere ungültige Eingaben nicht. Zeige Diff, Testausgabe und offene Fragen. Kein Push.“ Der Auftrag ist besser prüfbar als „Mach es richtig“, garantiert aber kein korrektes Ergebnis.

### Basisdateien: wofür und wo?

| Artefakt | Zweck | Einordnung |
| --- | --- | --- |
| `.github/copilot-instructions.md` | Projektweite Copilot-Anweisungen, z. B. Architekturüberblick, Build- und Testwege | Unterstützung je Copilot-Oberfläche prüfen. |
| `.github/instructions/*.instructions.md` | Pfadspezifische Anweisungen | Muster und Unterstützung hängen von der Oberfläche ab. |
| `AGENTS.md` | Anweisungen für unterstützte Agenten, z. B. Projektregeln und Grenzen | Kein einheitliches Verhalten aller Clients voraussetzen; Hierarchie und Ladeverhalten prüfen. |
| `CLAUDE.md` / `GEMINI.md` | Tool- bzw. Agentenanweisungen | Einige Copilot-Oberflächen unterstützen sie; andere Tools können anders damit umgehen. |
| `ME.md` | Mögliche persönliche, selbst definierte Präferenzen | Kein universeller automatischer Standard; nur nutzen, wenn Dein Tool sie lädt oder Du sie explizit einbindest. Keine vertraulichen Angaben. |

**Mehrere Werkzeuge nutzen:** Schreibe gemeinsame Regeln in `AGENTS.md`. `.github/copilot-instructions.md` kann darauf verweisen. OpenCode lädt `AGENTS.md` (ersatzweise `CLAUDE.md`), aber **nicht** automatisch `.github/copilot-instructions.md`. Bei Bedarf trägst Du die Datei in `opencode.jsonc` unter `"instructions"` ein. [13] Der Übungsordner `teamboard/` zeigt diese Aufteilung.

Die [Copilot-Unterstützungsmatrix][3] ist maßgeblich für die gewählte Oberfläche. Laut GitHub kombinieren viele Oberflächen passende Anweisungen, ohne eine allgemeine Vorrangregel für Konflikte festzulegen. Halte Informationen knapp, überprüfbar und aktuell. Schreibe z. B. konkrete Testbefehle erst hinein, nachdem Du sie im Projekt geprüft hast. Keine Zugangsdaten in Anweisungsdateien.

### Was gehört wohin?

- Immer relevant: Projektzweck, wichtigste Konventionen, verifizierte Build-/Testwege.
- Nur bei Bedarf: Details eines Teilsystems, spezielle Review-Anleitung, Migrationsplan.
- Nicht in Anweisungsdateien: Zugangsdaten, unüberprüfte Behauptungen, ungeklärte fachliche Entscheidungen.
- Bei langen Sitzungen: Erkenntnisse und offene Fragen zusammenfassen und bei Bedarf eine neue Sitzung mit gezieltem Kontext beginnen; Zusammenfassungen können ebenfalls Informationen verlieren.

## 3. Agentic Workflow und Optimierung

```mermaid
flowchart LR
    Ziel["Ziel und Akzeptanzkriterien"] --> Kontext["Kontext"]
    Kontext --> Plan["Plan"] --> Ausfuehrung["Begrenzte Ausführung"]
    Ausfuehrung --> Diff["Diff"] --> Tests["Tests / Tool-Feedback"]
    Tests --> Review["Review"] --> Verbesserungen["Verbesserungen"]
    Verbesserungen --> Ziel
```

1. **Verstehen:** Den Auftrag, betroffene Komponenten und Nicht-Ziele klären.
2. **Planen:** Kleine, überprüfbare Schritte und eine passende Prüfmethode wählen.
3. **Ausführen:** Tool-Aufrufe und Dateizugriffe bewusst freigeben; in einer begrenzten Umgebung arbeiten.
4. **Beobachten:** Diffs, tatsächliche Tool-Ausgaben und Fehlermeldungen lesen.
5. **Prüfen:** Fachfälle, Tests, Sicherheit, Architektur und Wartbarkeit unabhängig beurteilen.
6. **Verbessern:** Wiederkehrende Fehler durch bessere Kontextbereitstellung, Tests oder technische Gates adressieren.

**Optimierung bedeutet nicht maximale Automatisierung.** Messe bei vergleichbaren Aufgaben neben der Erstellungszeit auch Wartezeit, Review, Nacharbeit, Fehlversuche, Kosten und Ergebnisqualität. Ein einzelner Demo-Lauf ist kein Produktivitätsnachweis. METR weist darauf hin, dass ältere Messungen nicht ohne Weiteres auf aktuelle Tools übertragbar sind und die neuere Messung 2026 durch Selektion stark eingeschränkt ist. [4]

### Menschliche Freigabe und Autonomie

Lesen, lokale Änderungen, externe Anfragen, Commits, Pushes und Deployments haben unterschiedliche Risiken. Erhöhe Autonomie nur für eine klar abgegrenzte, beobachtbare und möglichst reversible Aufgabe. Die Zustimmung zu einer Änderung ist keine Zustimmung zum Push. Selbst ein erfolgreicher Testlauf beweist nur, was die Tests tatsächlich abdecken. Ein zweiter Agent kann zusätzliche Sicht liefern, aber dieselben blinden Flecken teilen.

## 4. AI-CLI-Tools und Copilot

Eine CLI verbindet Agentenarbeit mit dem Terminal: Sie kann abhängig von Umgebung und Freigabe Projektdateien durchsuchen, Befehle ausführen und Änderungen vornehmen. Andere Harnesses wie Claude Code, Codex oder OpenCode verfolgen ähnliche Grundideen, unterscheiden sich aber bei Konfiguration, Fähigkeiten und Sicherheitsmechanismen. Produktvergleiche sind Momentaufnahmen; vergleiche konkrete Arbeitsaufgaben, statt aus Modellnamen auf Qualität zu schließen.

Für Copilot CLI müssen Installation, Authentifizierung, Lizenz, Unternehmensrichtlinien und verfügbare Modelle vorab geklärt werden. GitHub dokumentiert eine separate CLI-Installation und weist darauf hin, dass Organisationen deren Nutzung deaktivieren können. [5] Ein Copilot-Zugang in der IDE beweist nicht, dass alle CLI-, Cloud-Agent- oder MCP-Funktionen freigegeben sind.

Im manuellen Freigabemodus von Copilot CLI prüfst Du angefragte Aktionen. Bestehende Freigaben und Richtlinien beeinflussen die tatsächlichen Rückfragen. Pauschale Freigaben wie `--allow-all` (Copilot CLI) oder `--auto` (OpenCode) sind für diese Schulung **nicht** vorgesehen; auch Filter oder Pfadprüfungen sind keine vollständige Sandbox. [6] Bei fehlender CLI arbeitet Ihr in der IDE, zu zweit oder anhand des vorbereiteten Materials.

### Copilot im Terminal: Copilot CLI oder OpenCode

GitHub unterstützt seit Januar 2026 die Nutzung eines Copilot-Abonnements (Pro, Pro+, Business, Enterprise) im Open-Source-Harness **OpenCode**. [14] Starte OpenCode und wähle `/connect` → **GitHub Copilot**. Melde Dich per Gerätecode bei GitHub.com oder GitHub Enterprise an und wähle über `/models` ein Modell. Das Konto braucht Copilot-Chat-Zugriff. [15] Kläre vorher, ob Eure Organisation die Nutzung außerhalb der GitHub-Oberflächen erlaubt.

| Thema | Copilot CLI | OpenCode mit Copilot |
| --- | --- | --- |
| Anbieter | GitHub | Open Source; Copilot ist einer von vielen Modellanbietern |
| Projektanweisungen | u. a. `.github/copilot-instructions.md`, `AGENTS.md` | `AGENTS.md`, ersatzweise `CLAUDE.md`; weitere Dateien über `"instructions"` [13] |
| Skills | `.github/skills`, `.claude/skills`, `.agents/skills` [16] | `.opencode/skills`, `.claude/skills`, `.agents/skills` [17] |
| Eigene Agenten | Custom Agents | Markdown-Agenten in `.opencode/agents/` mit eigenen Rechten [18] |
| Rechte ohne Konfiguration | Lesen meist automatisch; Rückfrage vor Änderungen, riskanten Befehlen und URLs [6] | **fast alles erlaubt**, nur `.env`-Dateien mit Rückfrage [19] |
| Harte Grenzen | Richtlinien, `--deny-tool` | `policies`: binär, ohne Rückfrage, auch gegen „Allow always“ [20] |

**Dasselbe Modell kann sich in unterschiedlichen Harnesses anders verhalten.** Dafür können sich unter anderem Kontext und Rechte unterscheiden. Ein Ausschnitt aus der Schulungskonfiguration `teamboard/opencode.jsonc`:

```jsonc
{
  "permissions": [
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" }
  ],
  "policies": [
    { "action": "tool.use", "resource": "shell:git push *", "effect": "deny" }
  ]
}
```

Bei `permissions` gewinnt die letzte passende Regel; deshalb steht die breite Regel zuerst. Eine Policy sperrt ohne Rückfrage. Auch das ist keine Sandbox: Die Shell läuft mit den Rechten Deines Benutzers, und die Erkennung von Befehlen ist nach eigener Angabe der Doku nur „best effort“. [19] `/undo` macht die letzten Dateiänderungen über Snapshots rückgängig, ersetzt aber Git nicht.

### Kosten

Seit 01.06.2026 rechnet GitHub Copilot nach Verbrauch ab: Tokens werden je nach Modell in **AI Credits** umgerechnet (1 Credit = 0,01 USD). Chat, Copilot CLI und Cloud-Agent verbrauchen Credits; ein Kontingent ist im Plan enthalten. [21] Agentische Läufe mit vielen Schritten, großen Kontexten oder Subagenten kosten entsprechend mehr. Wähle das Modell passend zur Aufgabe und achte auf die Verbrauchsanzeige. Wie Nutzung über OpenCode genau verrechnet wird, prüfst Du in der GitHub-Abrechnungsübersicht Deines Kontos.

## 5. MCP, Tools und Infrastruktur

Das **Model Context Protocol (MCP)** beschreibt eine standardisierte Verbindung zwischen einem Host/Client und einem Server. Der Server kann unter anderem Tools und Kontext anbieten. Ein Tool kann z. B. Dokumentation durchsuchen; andere Tools können schreiben oder externe Dienste ansprechen. Nicht jeder Client unterstützt alle MCP-Funktionen. Das Protokoll standardisiert Schnittstellen, gewährleistet aber nicht die Vertrauenswürdigkeit des Servers. [7]

```mermaid
flowchart LR
    Du["Du"] --> Harness["Copilot / Harness"] --> Client["MCP-Client"]
    Client --> Server["MCP-Server"] --> Daten["Dokumentation / API"]
    Freigabe["Tool-Freigabe"] --> Client
    Rechte["Prozess- und Datenrechte"] --> Server
```

### MCP-Kandidaten nach Bedarf

| Kandidat | Nutzen | Vor Einsatz prüfen |
| --- | --- | --- |
| GitHub MCP | Repositories, Issues und Pull Requests im Arbeitsfluss recherchieren | Authentifizierung, Repository- und Schreibrechte; Oberfläche und Organisationsrichtlinie. |
| Dokumentations-MCP, z. B. Context7 | Aktuelle Bibliotheksdokumentation auffinden | Quellen, Datenabfluss, externe Dienstbedingungen und Verfügbarkeit; Aussagen gegen Originaldokumentation prüfen. |
| codebase-memory-mcp | Repository lokal indexieren und Codebeziehungen untersuchen | Umfang und Speicherort des Index, Prozessrechte und Freigabe für den Code prüfen; Ergebnisse am Quellcode verifizieren. |
| Playwright MCP | UI-Zustände ansehen und Browseraktionen durchführen | Nur freigegebene Testumgebungen und Dummy-Daten; Browser-, Netzwerk- und Sitzungsrechte. |
| Interner Wissens-/Ticket-MCP | Projektinformationen gezielt auffinden | Klassifizierung, Mandantentrennung, Freigaben, Protokollierung und Löschregeln. |

Das sind **Kandidaten, keine generelle Installationsliste**. Ein vorhandenes CLI oder eine Suche kann für eine einzelne Aufgabe ausreichen. Für Copilot CLI beschreibt GitHub den GitHub-MCP-Server als integriert; Verfügbarkeit und Zugriff hängen dennoch von Authentifizierung und Richtlinien ab. [8]

### Drei MCP-Server praktisch nutzen

Die folgenden Beispiele sind **optional**, keine Freigabe zur Installation. Kläre zuerst Organisationsrichtlinien, Herkunft, Version und Rechte. Nutze eine getrennte, freigegebene Demo-Umgebung mit fiktiven Daten. Die mitgelieferte `teamboard/opencode.jsonc` sperrt MCP bewusst; sie bleibt unverändert. Für eine Demo genügt es nicht, dort einen Server einzutragen. Verwende eine gesonderte, freigegebene Umgebung und beachte auch übergeordnete Policies.

| Server | Beispielauftrag | Datenfluss und Prüfung |
| --- | --- | --- |
| Context7 | „Finde die offizielle Dokumentation zur passenden TypeScript-Bibliotheksversion und nenne die Quelle.“ | Suchanfrage und Tool-Argumente gehen an einen externen Dienst. Keine vertraulichen Inhalte senden; die gefundene Aussage in der Originaldokumentation prüfen. |
| codebase-memory-mcp | „Indexiere die freigegebene TeamBoard-Kopie und erkläre den Weg vom API-Aufruf zur Validierung mit Fundstellen.“ | Der lokale Prozess liest Projektdateien und legt einen lokalen Index an. Nur freigegebene Dateien indexieren, Speicherort und Löschregeln prüfen; Ergebnisse mit dem Quellcode vergleichen. Der Graph zeigt keine vollständige Laufzeitbeobachtung. |
| GitHub MCP | „Fasse ein freigegebenes öffentliches Repository und seine offenen Issues mit Links zusammen.“ | Anfragen und Zugangsdaten gehen an GitHub; Ergebnisse können im Agentenkontext und beim Modellanbieter landen. Nutze die kleinsten erforderlichen Rechte und kontrolliere Fundstellen. |

Falls ein Server, Konto, Netzwerk oder eine Freigabe fehlt: Recherchiere die Dokumentation im Browser, lies die TeamBoard-Dateien direkt oder öffne das öffentliche Repository im Browser. Der Sicherheitscheck und Übung 4 funktionieren ohne MCP-Verbindung.

#### Beispiel: Copilot CLI

Context7 nutzt hier HTTP, codebase-memory-mcp einen zuvor aus einer geprüften Release-Quelle installierten lokalen Prozess. Ergänze die Einträge in einer bestehenden `~/.copilot/mcp-config.json`, statt die Datei zu überschreiben. Projektbezogen ist auch `.mcp.json` im Repository möglich; Projektdateien haben Vorrang vor gleichnamigen globalen Einträgen und setzen einen vertrauten Ordner voraus. Ersetze den ausführbaren Pfad durch den tatsächlichen Installationspfad. [8, 22, 23]

```json
{
  "mcpServers": {
    "context7": {
      "type": "http",
      "url": "https://mcp.context7.com/mcp",
      "headers": { "CONTEXT7_API_KEY": "${CONTEXT7_API_KEY}" },
      "tools": ["*"]
    },
    "codebase-memory-mcp": {
      "type": "local",
      "command": "/path/to/codebase-memory-mcp",
      "args": [],
      "tools": ["*"]
    }
  }
}
```

Setze `CONTEXT7_API_KEY` außerhalb der Datei und der Shell-Historie nach den Vorgaben Deiner Umgebung. Falls Du keinen Schlüssel verwendest, entferne den gesamten `headers`-Eintrag; Verfügbarkeit und Kontingent können eingeschränkt sein. GitHub MCP ist in Copilot CLI bereits integriert: Prüfe mit `/mcp` den Status und die angebotenen Tools, statt einen zweiten GitHub-Server anzulegen. Der integrierte Server ist nicht allein durch dieses Beispiel auf lesende Tools begrenzt: Prüfe Freigaben und Zugriffsrechte vor jedem Aufruf. [8]

#### Beispiel: OpenCode V2

Ergänze die Server unter `mcp.servers` in einer bestehenden projektlokalen `opencode.jsonc` oder global unter `~/.config/opencode/opencode.jsonc`; nicht die übrigen Einstellungen überschreiben. Projektkonfigurationen und verwaltete Vorgaben können andere Einstellungen überlagern. Ein gleichnamiger Servereintrag wird als Ganzes ersetzt. Der lokale Pfad ist anzupassen. [24]

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "context7": {
        "type": "remote",
        "url": "https://mcp.context7.com/mcp",
        "oauth": false,
        "headers": { "CONTEXT7_API_KEY": "{env:CONTEXT7_API_KEY}" }
      },
      "codebase-memory-mcp": {
        "type": "local",
        "command": ["/path/to/codebase-memory-mcp"]
      },
      "github-readonly": {
        "type": "remote",
        "url": "https://api.githubcopilot.com/mcp/readonly",
        "oauth": {
          "client_id": "{env:GITHUB_MCP_CLIENT_ID}",
          "client_secret": "{env:GITHUB_MCP_CLIENT_SECRET}",
          "redirect_uri": "http://127.0.0.1:19876/callback"
        }
      }
    }
  }
}
```

Das Context7-Beispiel verwendet einen API-Schlüssel aus der Umgebung, nicht aus der Konfigurationsdatei. Das GitHub-Beispiel setzt eine vorab registrierte und freigegebene OAuth-App voraus: Hinterlege Client-ID und Client-Secret in der Umgebung; die Callback-URL muss zur Registrierung passen. GitHub unterstützt für diesen Server keine dynamische Clientregistrierung. Ohne freigegebene App nutze den Browser-Fallback. Prüfe `opencode mcp list`, öffne bei ausstehender Anmeldung `/mcps` und folge dem Anmeldedialog. Der GitHub-Endpunkt bietet lesende Tools an; das ersetzt weder die Einschränkung der Kontorechte noch eine Prüfung der übertragenen Daten. [24, 25, 26] Der Status „verbunden“ belegt nicht, dass jeder Auftrag berechtigt oder sicher ist.

Die lokalen Indexdaten bleiben laut Anbieter auf dem Rechner; Abfragen und Ergebnisse können jedoch über den Agenten an das konfigurierte Modell übertragen werden. Auch eine Read-only-Toolauswahl ist keine Prozessisolation. [23]

### Sicherheitscheck vor der Integration

1. Brauchen wir die Integration tatsächlich? Gibt es eine einfachere lesende Alternative?
2. Wer betreibt und aktualisiert sie? Sind Quelle, Version und Abhängigkeiten geprüft?
3. Welche Daten werden gelesen, übertragen oder gespeichert? Sind sie dafür freigegeben?
4. Welche Rechte braucht der **Serverprozess**, welche die angebotenen **Tools**, welche die externen Zugangsdaten?
5. Welche Isolation, Netzwerkbegrenzung und Freigaben gelten? Was wird protokolliert und wie wird der Zugriff entzogen?
6. Können Inhalte oder Toolbeschreibungen fremde Anweisungen enthalten? Externe Inhalte bleiben Daten, auch wenn darin „System“ steht.

Ein lokal per stdio gestarteter MCP-Server ist ausführbarer Code mit den Rechten seiner Laufzeitumgebung; Tool-Listen oder angebliche Read-only-Markierungen ersetzen keine Isolation. Ein entfernter Server läuft nicht als lokaler Prozess, erhält aber die übertragenen Daten und seine eigenen serverseitigen Rechte. MCP-Sicherheitshinweise erläutern diese Vertrauensgrenzen. [7, 9] GitHub dokumentiert für seinen Cloud-Agenten ein anderes Freigabemodell als für manuelle CLI-Freigaben; prüfe die konkrete Oberfläche. [10]

## 6. Skills, Hooks, Agenten und Plugins

| Baustein | Zweck | Beispiel und Vorsicht |
| --- | --- | --- |
| Custom Instructions | Wiederkehrender Kontext im passenden Geltungsbereich | Projektkonventionen; können veralten oder kollidieren. |
| Skill | Bei passender Aufgabe geladene Anleitung, ggf. mit Ressourcen/Skripten | Wiederholbares Review-Verfahren; Text kann ignoriert werden, Skripte sind Code. |
| Custom Agent | Spezialisierte Rolle mit Anweisungen und ggf. begrenztem Toolset | Review-Rolle; nicht automatisch unabhängig oder ohne Schreibrechte. |
| Subagent | Delegierter Lauf, häufig mit getrenntem Kontext | Recherche abgrenzen; zusätzliche Kosten und Koordination. |
| Hook | Code, der bei einem unterstützten Ereignis ausgeführt wird | Prüfung oder Protokollierung; selbst sicher konfigurieren und testen. |
| Plugin | Paket aus mehreren Erweiterungen | Kann Skills, Hooks, Agenten oder MCP-Konfiguration bündeln; Herkunft und jeden enthaltenen Bestandteil prüfen. |

Sinnvolle erste Erweiterungen sind **eine projektspezifische Review-Skill**, ein **Test- oder Architektur-Check** und – falls wirklich benötigt und freigegeben – eine Dokumentationsanbindung. Keine ungeprüfte Plugin-Sammlung installieren. GitHub dokumentiert die Unterschiede und die oberflächenabhängige Unterstützung. [11, 12]

Ein konkreter Kandidat zum Anschauen ist [`pr-review` im Awesome-Copilot-Katalog](https://github.com/github/awesome-copilot/blob/main/docs/README.plugins.md): Es unterstützt die strukturierte Sicht auf Pull-Request-Änderungen. Prüfe vor der Nutzung die tatsächlichen Komponenten, unterstützte Oberfläche, Datenzugriffe, Lizenz und Freigabe; der Katalogeintrag allein ist kein Sicherheitsnachweis. Eine eigene kleine Review-Skill kann die einfachere Alternative sein, wenn Ihr kein Plugin benötigt.

Der Übungsordner `teamboard/` enthält zwei Beispiele für Harness Engineering: die Skill `.agents/skills/review-zettel/SKILL.md` (von Copilot und OpenCode gefunden) und den Review-Subagenten `.opencode/agents/reviewer.md`. Dem Subagenten sind Schreib- und Shell-Rechte technisch entzogen, nicht nur per Textanweisung. Er liefert eine zusätzliche Sicht, kann aber dieselben blinden Flecken haben wie der ausführende Agent.

## 7. Architektur und Codequalität

Agenten können bei Codearchäologie, Abhängigkeitsanalysen, Testfallideen, Architekturvarianten und Review helfen. Ein nützlicher Auftrag fordert **konkrete Fundstellen, Annahmen, Gegenbeispiele und offene Fragen**. Prüfe insbesondere dynamische Aufrufe, externe Dienste, fachliche Invarianten, Sicherheitsgrenzen und Datenflüsse. Aus einer statischen Analyse folgt nicht automatisch, was zur Laufzeit tatsächlich passiert.

Im TeamBoard-Beispiel besteht der vorhandene Test, obwohl `"  "` nach der bisherigen Prüfung als leerer Titel gespeichert wird. Prüfe daher nicht nur, ob Tests laufen, sondern auch, ob sie die Fachregel abdecken und welche Fälle fehlen. Ein Review-Zettel enthält Änderung, Risiko, Belege, Teststatus und offene Punkte.

## 8. Für Deinen Alltag

1. Wähle eine kleine, risikoarme Aufgabe mit bekanntem Prüfkriterium.
2. Gib dem Agenten nur den notwendigen Kontext und ausdrücklich begrenzte Rechte.
3. Fordere Plan, Quellen bzw. Fundstellen und einen nachvollziehbaren Teststatus.
4. Prüfe die tatsächlichen Änderungen und Tool-Aktionen selbst.
5. Halte eine Erkenntnis fest und entscheide, ob sich ein wiederverwendbarer Kontext oder Test lohnt.

## Quellen und weiterführende Links

Recherche: 27.11.2026, OpenCode, Abrechnung und Skills ergänzt am 04.12.2026 (OpenCode V2.4), MCP-Beispiele ergänzt am 07.12.2026. Produktdokumentation und Verfügbarkeit können sich ändern; überprüfe sie vor der Durchführung erneut.

1. [Martin Fowler: Harness Engineering](https://martinfowler.com/articles/harness-engineering.html) – Steuerung und Feedback.
2. [Martin Fowler: Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html) – Kontextmechanismen.
3. [GitHub: Support for different types of custom instructions](https://docs.github.com/en/copilot/reference/custom-instructions-support) und [Custom instructions](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions).
4. [METR: Changing our Developer Productivity Experiment Design, 2026](https://metr.org/blog/2026-02-24-uplift-update/) – Grenzen der Produktivitätsmessung.
5. [GitHub: Installing Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).
6. [GitHub: Allowing and denying tool use](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools).
7. [MCP Specification: Security and Trust & Safety](https://modelcontextprotocol.io/specification/2026-07-28).
8. [GitHub: Adding MCP servers for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers).
9. [MCP: Local Server Security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security).
10. [GitHub: Configure MCP servers for your repository](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers).
11. [GitHub: Comparing Copilot customization features](https://docs.github.com/en/copilot/concepts/customizations/comparing-customizations).
12. [GitHub: Plugins for GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/plugins).
13. [OpenCode: Instructions](https://opencode.ai/docs/instructions/) – `AGENTS.md`, `CLAUDE.md`-Fallback, `instructions`.
14. [GitHub Changelog: GitHub Copilot now supports OpenCode, 16.01.2026](https://github.blog/changelog/2026-01-16-github-copilot-now-supports-opencode/).
15. [OpenCode: Providers – Copilot](https://opencode.ai/docs/providers/).
16. [GitHub: About agent skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills).
17. [OpenCode: Skills](https://opencode.ai/docs/skills/).
18. [OpenCode: Agents](https://opencode.ai/docs/agents/).
19. [OpenCode: Permissions](https://opencode.ai/docs/permissions/) – Standardregeln, Scanner, Shell-Rechte.
20. [OpenCode: Policies](https://opencode.ai/docs/policies/).
21. [GitHub: Models and pricing for GitHub Copilot](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing) und [Usage-based billing for organizations](https://docs.github.com/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises).
22. [Context7: Einrichtung und Nutzung](https://github.com/upstash/context7#installation).
23. [codebase-memory-mcp: Einrichtung und Funktionsumfang](https://github.com/DeusData/codebase-memory-mcp#readme).
24. [OpenCode V2: MCP-Server](https://opencode.ai/docs/mcp-servers) und [Konfiguration](https://opencode.ai/docs/config).
25. [GitHub: Remote MCP Server](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md).
26. [GitHub: Authentication for host integrations](https://github.com/github/github-mcp-server/blob/main/docs/host-integration.md#authentication-and-authorization).

[3]: https://docs.github.com/en/copilot/reference/custom-instructions-support
