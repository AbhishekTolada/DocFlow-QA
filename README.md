# DocFlow QA

A self-contained document-intake and validation portfolio prototype. It addresses a common problem: information copied from invoices needs to become structured, reviewable records without silently accepting missing or inconsistent values.

## Run the demo

1. Download or clone this repository.
2. Open `index.html` in a modern browser. No installation, API keys, network calls, or server is required.
3. Load a synthetic valid or exception sample, or paste invoice text.
4. Review extracted fields, source evidence, data-quality issues, and export the structured record as JSON.

## What's demonstrated

- Deterministic text-to-record extraction with field-level source evidence
- Date parsing and validation, amount consistency checks, missing fields, and conflicting values
- Human review of flagged exceptions rather than guessing missing values
- JSON export and a dependency-free interface

## Tests

With Node.js installed, run:

```sh
node test_docflow.js
```

The ten assertions cover field extraction, validation, conflicting values, blank input, leap-year dates, and evidence.

## Scope and limitations

This is an independent, AI-assisted portfolio demonstration using synthetic sample data, not a commercial or employer-owned system. The extraction is rule-based, not a trained machine-learning model. It accepts pasted text and does not implement OCR, PDF upload, live LLM inference, persistence, authentication, or production security. It is intended to illustrate the document processing and QA workflow; it is not a production-ready extraction service.

