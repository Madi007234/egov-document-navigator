<p align="center"><img src="docs/cover.svg" alt="eGov Document Navigator project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# eGov Document Navigator

**Know what’s missing before you apply.** A missing attachment can derail an otherwise ready application. Compare a case-specific checklist with the filenames you have, then focus on the items still missing.

> **At a glance:** Administrative workflows · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

Use **Code → Download ZIP** and extract the project, or clone it:

```bash
git clone https://github.com/Madi007234/egov-document-navigator.git
cd egov-document-navigator
npm start
```

Open **http://127.0.0.1:3089**, choose **Load sample**, and select **Run workflow**. On Windows, you can also double-click `START-WINDOWS.cmd`. No `npm install` is required.

Enter the service name, add checklist entries and select files whose **names and sizes only** will be read.

```bash
npm run cli -- examples/input.json
```

## What the output looks like

The bundled example checks an application pack against three checklist entries. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings, so verify suggestions before relying on them.

## Boundaries and data

File names are matched case-insensitively, and optional extension and size rules are checked against local metadata. File contents are not reviewed. The eGov link opens the official portal, and this app does not retrieve requirements, give legal advice, or file forms. The Node server listens only on loopback. Reports are not automatically uploaded. Labeled optional connectors use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses, so no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/documents.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)

## New in this update

Add optional "extensions": ["pdf"] and "maxBytes": 5000000 to a checklist item. The file chooser records only name and size. Size limits require metadata: older lists of strings still work, but a constrained match with no size is marked review. Each missing or review item includes an action in the report and JSON export. A file extension is not proof of file format. The chooser never reads file contents.

## Run it on Windows / Быстрый запуск

1. Install Node.js 22 or newer, then extract the repository ZIP.
2. Open PowerShell in the extracted folder. Run `node --version` and then `npm start`.
3. Open [http://127.0.0.1:3089](http://127.0.0.1:3089). Click **Load sample → Run workflow → Export JSON**.
4. To run from the terminal: `npm run cli -- examples/input.json`. To run checks: `npm test`.

Если порт занят, выполни в PowerShell:

```powershell
$env:PORT = "3100"
npm start
```

Затем открой `http://127.0.0.1:3100`. Если PowerShell блокирует npm.ps1, используй `npm.cmd start` или `node src/server.js`. Если команда Node не найдена, открой новый PowerShell после установки. Внешний доступ к localhost не нужен.
