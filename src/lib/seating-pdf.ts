import { jsPDF } from "jspdf";

export type Occupied = Set<string>;
export const key = (b: number, t: number, c: number) => `${b}-${t}-${c}`;

export function downloadSeatingPdf(opts: {
  tables: number;
  chairs: number;
  batches: number;
  occupied: Occupied;
  client?: string;
  date?: string;
}) {
  const { tables, chairs, batches, occupied, client, date } = opts;
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const marginX = 8;
  const marginTop = 18; // Increased slightly to make space for the top header info
  const marginBottom = 8;
  const colW = (pageW - marginX * 2) / batches;

  // Per batch column: 2 tables per row
  const tablesPerRow = Math.min(2, tables);
  const rows = Math.ceil(tables / tablesPerRow);

  const cellW = colW / tablesPerRow;
  const cellH = (pageH - marginTop - marginBottom) / rows;
  const unit = Math.min(cellW, cellH);
  const tableR = unit * 0.28;
  const chairOffset = tableR + unit * 0.07;
  const chairSize = unit * 0.07;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  
  if (client) {
    doc.text(`Client: ${client}`, pageW - marginX, 8, { align: "right" });
  }
  if (date) {
    doc.text(`Date: ${date}`, pageW - marginX, 12, { align: "right" });
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);

  for (let b = 0; b < batches; b++) {
    const colX = marginX + colW * b;
    doc.text(`BATCH ${b + 1}`, colX + colW / 2, marginTop - 4, { align: "center" });

    for (let t = 0; t < tables; t++) {
      const r = Math.floor(t / tablesPerRow);
      const c = t % tablesPerRow;
      const cx = colX + cellW * (c + 0.5);
      const cy = marginTop + cellH * (r + 0.5);

      doc.setLineWidth(0.2);
      doc.setDrawColor(40);
      doc.circle(cx, cy, tableR, "S");

      for (let i = 0; i < chairs; i++) {
        const a = (i / chairs) * Math.PI * 2 - Math.PI / 2;
        const chx = cx + Math.cos(a) * chairOffset - chairSize / 2;
        const chy = cy + Math.sin(a) * chairOffset - chairSize / 2;
        const filled = occupied.has(key(b, t, i));
        if (filled) {
          doc.setFillColor(40, 40, 40);
          doc.roundedRect(chx, chy, chairSize, chairSize, chairSize / 3, chairSize / 3, "FD");
        } else {
          doc.roundedRect(chx, chy, chairSize, chairSize, chairSize / 3, chairSize / 3, "S");
        }
      }
      doc.setFont("helvetica", "bold");
    }
  }

  doc.save(`banquet-seating-${Date.now()}.pdf`);
}
