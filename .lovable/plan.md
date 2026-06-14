
## Goal

A simple single-page tool for Banquet Managers to lay out tables/chairs across batches, mark which chairs are occupied as guests arrive, and export the layout as a PDF for billing.

## Interface

One page (`/`) with two sections:

**1. Inputs (top bar)**
- Number of tables (1–30)
- Chairs per table (1–20)
- Number of batches (1–6)
- Buttons: "Generate", "Download PDF", "Reset"

**2. Layout canvas**
- Page is divided into N vertical columns, one per batch, each labeled `BATCH 1`, `BATCH 2`, …
- Each column contains the same set of tables (e.g. 5), arranged in 2 columns × however many rows are needed.
- Each table = a circle with the chair count drawn as small rounded rectangles evenly spaced around it (matching the reference PDF style — plain black-on-white line art, no fills).
- Table number shown in the middle of the circle.
- Each chair is clickable: tap to toggle occupied (filled) / empty (outline). This is how the manager tracks arrivals per batch. Counter under each batch column shows `occupied / total`.

## PDF Export

- Client-side using `jspdf` (landscape A4).
- Renders the same layout with simple vector shapes (circles + chair rectangles), preserving occupied/empty state and batch labels.
- Filename: `banquet-seating-<timestamp>.pdf`.

## Technical Details

- Single route `src/routes/index.tsx`, replacing the placeholder.
- Component `SeatingLayout.tsx` renders SVG tables/chairs; chair state stored as `Set<string>` keyed by `batch-table-chair`.
- `pdf.ts` helper draws the same primitives onto jsPDF.
- Dependency to add: `jspdf`.
- No backend, no AI, no persistence.

## Out of Scope

- Authentication, saved sessions, multi-page export, guest names.
