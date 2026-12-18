# Loan document review

**Time:** 45 minutes

## Context

Our system uses AI to extract fields from mortgage documents: Closing Disclosures, Title Commitments and Deeds. Before those values are used downstream, a human reviewer checks each one against its source in the document. Each extracted field comes with a confidence score (0 to 1) and the text it was read from.

You're building the reviewer's screen. The repo has unstyled presentational components and a JSON file of documents. Nothing is wired up yet.

## What's in the repo

- `public/documents.json`: the documents to review.
- `src/types.ts`: types for the data.
- `src/components/`: `DocumentList`, `DocumentDetail`, `FieldRow`, `ProgressSummary`, `SubmitBar`. These only render props. You can change them however you like.
- `src/App.tsx`: where you wire everything together.
- `src/index.css`: an empty stylesheet, already imported.

## Tasks

Work through these in order. Getting partway through with solid work beats rushing to the end.

1. **Load and display.** Load the documents and show them in a list. Selecting a document shows its fields.
2. **Review fields.** The reviewer can accept, edit or reject each field.
3. **Submit.** Block Submit until the required fields have been reviewed.
4. **Edge cases.** Make the app hold up against what's actually in the data.
5. **Improve it with AI.** Use AI to add 1 or 2 features that improve the reviewer's experience. Be ready to explain why you chose them.

## Rules

- Any field with a confidence under **0.7** must be explicitly reviewed (accepted, edited or rejected) before the review can be submitted.
- Editing a field must keep the original AI-extracted value alongside the new one (audit trail).
- There is one Submit for the whole review. On submit, log the review result to the console and show a success state.
- Styling is part of this exercise. Use any approach you like, and AI is welcome here too.

## Using AI

AI tools are allowed and encouraged. As you work, narrate:

- what you ask the AI for,
- what you accept as is, and
- what you change or reject, and why.

We care more about how you direct and check the AI than how much code it writes.

## Questions

If something in this spec is unclear, ask. If you'd rather keep going, make a reasonable call and tell us what you assumed.
