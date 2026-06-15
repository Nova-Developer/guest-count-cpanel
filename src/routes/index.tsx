import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SeatingLayout } from "@/components/SeatingLayout";
import { downloadSeatingPdf, type Occupied } from "@/lib/seating-pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Banquet Seating Tracker." },
      {
        name: "description",
        content:
          "Lay out banquet tables and chairs by batch, mark guest arrivals, and export the seating chart as PDF.",
      },
      { property: "og:title", content: "Banquet Seating Tracker." },
      {
        property: "og:description",
        content:
          "Lay out banquet tables and chairs by batch, mark guest arrivals, and export the seating chart as PDF.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [tables, setTables] = useState(10);
  const [chairs, setChairs] = useState(10);
  const [batches, setBatches] = useState(2);
  const [client, setClient] = useState("");
  const [date, setDate] = useState("");

  const [active, setActive] = useState({ tables: 10, chairs: 10, batches: 2 });
  const [occupied, setOccupied] = useState<Occupied>(new Set());

  const clamp = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Math.floor(Number.isFinite(n) ? n : min)));

  const generate = () => {
    setActive({
      tables: clamp(tables, 1, 30),
      chairs: clamp(chairs, 1, 20),
      batches: clamp(batches, 1, 6),
    });
    setOccupied(new Set());
  };

  const toggle = (k: string) => {
    setOccupied((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const reset = () => setOccupied(new Set());

  const download = () =>
    downloadSeatingPdf({
      tables: active.tables,
      chairs: active.chairs,
      batches: active.batches,
      occupied,
      client,
      date,
    });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <h1 className="text-xl font-semibold">Banquet Seating Tracker.</h1>
          <p className="text-sm text-muted-foreground">
            Tap a chair to mark a guest as seated. Download a PDF for billing at the end of the
            program.
          </p>
        </div>
      </header>

      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-end gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="tables">Number of tables</Label>
            <Input
              id="tables"
              type="number"
              min={1}
              max={30}
              value={tables}
              onChange={(e) => setTables(Number(e.target.value))}
              className="w-32"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="chairs">Chairs per table</Label>
            <Input
              id="chairs"
              type="number"
              min={1}
              max={20}
              value={chairs}
              onChange={(e) => setChairs(Number(e.target.value))}
              className="w-32"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="batches">Expected batches</Label>
            <Input
              id="batches"
              type="number"
              min={1}
              max={6}
              value={batches}
              onChange={(e) => setBatches(Number(e.target.value))}
              className="w-32"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="client">Client</Label>
            <Input
              id="client"
              type="text"
              placeholder="e.g. Football Federation"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-44"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="text"
              placeholder="e.g. 26/Jun/2026"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-40"
            />
          </div>
          <div className="flex gap-2 ml-auto">
            <Button onClick={generate}>Generate</Button>
            <Button variant="outline" onClick={reset}>
              Clear seats
            </Button>
            <Button variant="secondary" onClick={download}>
              Download PDF
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        {(client || date) && (
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="text-base font-serif tracking-wide text-foreground space-x-6">
              {client && <span>{client}</span>}
              {client && date && <span className="text-muted-foreground">|</span>}
              {date && <span>{date}</span>}
            </div>
            <div className="mt-2 h-px w-40 bg-foreground" />
            <div className="mt-1 h-px w-56 bg-foreground" />
          </div>
        )}
        <SeatingLayout
          tables={active.tables}
          chairs={active.chairs}
          batches={active.batches}
          occupied={occupied}
          onToggle={toggle}
        />
      </section>
    </main>
  );
}
