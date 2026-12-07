# Diagramme für die Folien

Die Dateien `*.mmd` enthalten die Mermaid-Quellen. Die daraus erzeugten SVG-Dateien werden in `02-folien.md` eingebunden. Die SVG-Dateien neben der HTML-Datei bereitstellen.

Diagramme nach einer Änderung mit installiertem Mermaid CLI neu erzeugen:

```bash
mmdc -i diagrams/harness.mmd -o diagrams/harness.svg -b transparent
mmdc -i diagrams/workflow.mmd -o diagrams/workflow.svg -b transparent
mmdc -i diagrams/mcp.mmd -o diagrams/mcp.svg -b transparent
```

Folien aus dem Schulungsordner exportieren:

```bash
marp --html 02-folien.md -o 02-folien.html
marp --html --allow-local-files 02-folien.md --pdf -o 02-folien.pdf
```

`--allow-local-files` nur für vertrauenswürdige Markdown-Dateien verwenden.
