import { useRef, useState, type PointerEvent } from "react";

import { cn } from "@/lib/utils";

const cuts = [
  { shape: "cut-a", color: "bg-tomato text-foreground", turn: "-4deg" },
  { shape: "cut-b", color: "bg-cobalt text-paper", turn: "3deg" },
  { shape: "cut-c", color: "bg-paper text-foreground", turn: "-2deg" },
  { shape: "cut-d", color: "bg-leaf text-paper", turn: "5deg" },
  { shape: "cut-e", color: "bg-blush text-foreground", turn: "-3deg" },
] as const;

interface Offset {
  x: number;
  y: number;
}

/** The name as cut-paper letters that visitors can push around. Decorative: the page's h1 says the name. */
export function NameTiles({ name }: { name: string }) {
  const letters = Array.from(name.toUpperCase());
  const [offsets, setOffsets] = useState<Record<number, Offset>>({});
  const [held, setHeld] = useState<number | null>(null);
  const start = useRef<Offset>({ x: 0, y: 0 });
  const moved = Object.keys(offsets).length > 0;

  function pick(event: PointerEvent<HTMLSpanElement>, index: number) {
    event.currentTarget.setPointerCapture(event.pointerId);
    const from = offsets[index] ?? { x: 0, y: 0 };
    start.current = { x: event.clientX - from.x, y: event.clientY - from.y };
    setHeld(index);
  }

  function drag(event: PointerEvent<HTMLSpanElement>, index: number) {
    if (held !== index) return;
    const next = { x: event.clientX - start.current.x, y: event.clientY - start.current.y };
    setOffsets((current) => ({ ...current, [index]: next }));
  }

  return (
    <div>
      <div className="@container" aria-hidden="true">
        <div className="flex select-none gap-[1.2cqw]">
          {letters.map((letter, index) => {
            const cut = cuts[index % cuts.length] ?? cuts[0];
            const offset = offsets[index] ?? { x: 0, y: 0 };
            return (
              <span
                key={index}
                data-testid="name-tile"
                onPointerDown={(event) => pick(event, index)}
                onPointerMove={(event) => drag(event, index)}
                onPointerUp={() => setHeld(null)}
                onPointerCancel={() => setHeld(null)}
                className={cn(
                  "paper-shadow min-w-0 flex-1 cursor-grab touch-pan-y",
                  held === index
                    ? "z-10 cursor-grabbing"
                    : "transition-transform duration-300 ease-out",
                )}
                style={{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(${cut.turn})` }}
              >
                <span
                  className={cn(
                    "tile-drop flex aspect-[5/6] items-center justify-center font-display font-extrabold leading-none",
                    cut.shape,
                    cut.color,
                  )}
                  style={{
                    fontSize: `${78 / letters.length}cqw`,
                    animationDelay: `${index * 70}ms`,
                  }}
                >
                  {letter}
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <div className="mt-5 flex min-h-9 items-center justify-end font-display text-lg">
        {moved ? (
          <button
            type="button"
            onClick={() => setOffsets({})}
            className="cursor-pointer underline decoration-2 underline-offset-4 hover:decoration-tomato"
          >
            Tidy my name up
          </button>
        ) : (
          <p aria-hidden="true">Go on, push the letters around.</p>
        )}
      </div>
    </div>
  );
}
