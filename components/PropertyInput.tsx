"use client";

import { PropertyDetails, type PropertyId } from "./PropertyDetails";

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  propertyDetails?: PropertyId;
  ariaLabel: string;
}

export function SliderRow({
  id,
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  propertyDetails,
  ariaLabel,
}: SliderRowProps) {
  const trigger = propertyDetails ? (
    <button
      type="button"
      className="inline-flex items-center gap-1 min-h-touch min-w-touch justify-center font-medium text-[var(--foreground)] hover:opacity-80 touch-manipulation"
      aria-label={`Learn more about ${label}`}
    >
      {label}
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--border)] text-xs text-[var(--muted)]">
        ?
      </span>
    </button>
  ) : null;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        {propertyDetails && trigger ? (
          <PropertyDetails property={propertyDetails} trigger={trigger} />
        ) : (
          <span className="font-medium text-[var(--foreground)]">{label}</span>
        )}
        <span className="text-[var(--muted)] tabular-nums">
          {value.toFixed(1)}{unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-3 rounded-full appearance-none bg-[var(--border)] accent-amber-500 touch-manipulation"
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value.toFixed(1)}${unit}`}
      />
    </div>
  );
}

interface NumberInputRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  unit?: string;
  ariaLabel: string;
}

export function NumberInputRow({
  id,
  label,
  value,
  min,
  max,
  onChange,
  unit = "",
  ariaLabel,
}: NumberInputRowProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    if (!Number.isNaN(v)) {
      onChange(Math.max(min, Math.min(max, Math.round(v))));
    }
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id} className="font-medium text-[var(--foreground)] min-h-touch flex items-center">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        className="w-20 min-h-touch px-3 rounded-lg border border-[var(--border)] bg-[var(--background)] text-right tabular-nums touch-manipulation"
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
      />
      {unit && <span className="text-[var(--muted)] w-6">{unit}</span>}
    </div>
  );
}

interface YeastTypeRowProps {
  value: "fresh" | "dry" | "instant";
  onChange: (value: "fresh" | "dry" | "instant") => void;
}

const yeastOptions: { value: "fresh" | "dry" | "instant"; label: string }[] = [
  { value: "fresh", label: "Fresh" },
  { value: "dry", label: "Dry" },
  { value: "instant", label: "Instant" },
];

export function YeastTypeRow({ value, onChange }: YeastTypeRowProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <PropertyDetails
          property="yeast"
          trigger={
            <button
              type="button"
              className="inline-flex items-center gap-1 min-h-touch min-w-touch justify-center font-medium text-[var(--foreground)] hover:opacity-80 touch-manipulation"
              aria-label="Learn more about yeast type"
            >
              Yeast type
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--border)] text-xs text-[var(--muted)]">
                ?
              </span>
            </button>
          }
        />
      </div>
      <div
        className="flex rounded-lg border border-[var(--border)] p-1 gap-1"
        role="group"
        aria-label="Yeast type"
      >
        {yeastOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 min-h-touch py-2 px-3 rounded-md text-sm font-medium touch-manipulation transition-colors ${
              value === opt.value
                ? "bg-amber-500 text-amber-950"
                : "bg-transparent text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
            aria-pressed={value === opt.value}
            aria-label={`Yeast: ${opt.label}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
