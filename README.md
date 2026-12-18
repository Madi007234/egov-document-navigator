# eGov Document Navigator

This tool shows what is missing from a folder before submitting an application. Add your own checklist, select the local files, and check the result. The app reads filenames and sizes, not file contents.

## Run locally

You need Node.js 22 or later. Download the ZIP from GitHub and extract it, or run:

```bash
git clone https://github.com/Madi007234/egov-document-navigator.git
cd egov-document-navigator
npm start
```

Open [http://127.0.0.1:3089](http://127.0.0.1:3089). Click **Load sample**, then **Run workflow**. Click **Export JSON** to save the result. There is no need to run `npm install`.

### Запуск на Windows

1. Установи Node.js 22 или новее и распакуй ZIP.
2. Дважды нажми `START-WINDOWS.cmd` или открой PowerShell в папке проекта и выполни `npm start`.
3. Открой `http://127.0.0.1:3089`, нажми **Load sample**, затем **Run workflow**.

Если PowerShell не запускает `npm.ps1`, используй `npm.cmd start`. Если порт занят, выполни две команды и открой `http://127.0.0.1:3100`:

```powershell
$env:PORT = "3100"
npm start
```

## Example

The example checks three required files and finds two. If a rule includes a size limit, selecting the file lets the app check it. The report gives you a next step for each missing or questionable item. See the [sample input](examples/input.json), [example report](docs/example-report.md), and [JSON result](examples/report.json).

To run the same sample from the terminal:

```bash
npm run cli -- examples/input.json
```

## Optional Ollama explanation

The report works without a model. To ask a local Ollama model to explain a report, set `ATLAS_OLLAMA_MODEL` to an installed model, restart the app, then click **Explain with local Ollama** after running the report. Compare any suggestions with the report before acting on them.

## Limits and privacy

The official eGov page is a reference link. The app does not fetch requirements from eGov, inspect document contents, give legal advice, or submit forms. The report runs locally. If you open the eGov link, that opens the official service in a separate tab. The app listens on loopback only.

## Tests and license

Run `npm test` or `npm run test:coverage`. GitHub Actions runs the tests on Windows and Linux using Node.js 22 and 24. Optional integrations are tested with mocks. [MIT license](LICENSE).
