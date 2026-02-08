"use client";

import { Drawer } from "vaul";

export type PropertyId = "hydration" | "salt" | "yeast";

const content: Record<
  PropertyId,
  { title: string; body: string }
> = {
  hydration: {
    title: "Hydration %",
    body: "Hydration is the ratio of water to flour by weight (baker's percentage). Higher hydration gives a softer, more open crumb and can be trickier to shape; lower hydration is firmer and easier to handle. Typical pizza dough is around 60–70%. Neapolitan styles often use 55–62%; New York style can go up to 65–70%.",
  },
  salt: {
    title: "Salt %",
    body: "Salt is expressed as a percentage of flour weight. It strengthens gluten, adds flavor, and slows fermentation slightly. Most pizza doughs use 2–3.5% salt. Too little can taste flat; too much can over-tighten the dough.",
  },
  yeast: {
    title: "Yeast % & type",
    body: "Yeast is given as a percentage of flour weight. Less yeast with longer fermentation often gives better flavor. Fresh, dry, and instant yeast are not interchangeable by weight: dry is about half as much as fresh, and instant about a third. This calculator adjusts the amount automatically based on the type you choose.",
  },
};

interface PropertyDetailsProps {
  property: PropertyId;
  trigger: React.ReactNode;
}

export function PropertyDetails({ property, trigger }: PropertyDetailsProps) {
  const { title, body } = content[property];

  return (
    <Drawer.Root direction="bottom" dismissible modal>
      <Drawer.Trigger asChild>
        {trigger}
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content
          className="bg-[var(--card)] flex flex-col max-h-[90dvh] fixed bottom-0 left-0 right-0 outline-none rounded-t-2xl"
          aria-labelledby="property-sheet-title"
          aria-describedby="property-sheet-body"
        >
          <div className="p-4 flex justify-center">
            <Drawer.Handle className="w-10 h-1 rounded-full bg-[var(--border)]" />
          </div>
          <h2 id="property-sheet-title" className="text-lg font-semibold px-4 pb-2">
            {title}
          </h2>
          <p
            id="property-sheet-body"
            className="px-4 pb-6 text-[var(--muted)] leading-relaxed"
          >
            {body}
          </p>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
