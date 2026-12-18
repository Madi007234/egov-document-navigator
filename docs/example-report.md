# eGov Document Navigator: sample analysis

**Input:** [sample fixture](../examples/input.json) · **Raw result:** [JSON report](../examples/report.json)

## Sample application pack

| Metric | Result |
|:--|--:|
| Required | 3 |
| Matched | 2 |

## Findings

| Finding | Status | Detail |
|:--|:--|:--|
| Application form | `ready` | application.pdf |
| Supporting statement | `ready` | statement.pdf |
| Proof of payment | `missing` | payment.pdf |

> Matches file names only, not file contents. Verify the current requirements with the official service before submitting.

## New result details

Add optional "extensions": ["pdf"] and "maxBytes": 5000000 to a checklist item. The file chooser records only name and size. Size limits require metadata: older lists of strings still work, but a constrained match with no size is marked review. Each missing or review item includes an action in the report and JSON export. A file extension is not proof of file format. The chooser never reads file contents.
