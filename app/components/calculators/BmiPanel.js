"use client";

import { useEffect, useMemo } from "react";
import useLocalStorageState from "../../hooks/useLocalStorageState";
import { bmiCategory, computeBmi, validateBmiInputs } from "../../lib/calculators";
import { formatNumber } from "../../lib/format";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useToast } from "../ToastProvider";

const defaultState = {
  unit: "metric",
  heightCm: "",
  weightKg: "",
  heightFt: "",
  heightIn: "",
  weightLb: "",
};

function buildCopyText(inputs, bmi, category) {
  const parts = [
    `BMI summary`,
    `Units: ${inputs.unit}`,
    inputs.unit === "metric"
      ? `Height: ${inputs.heightCm} cm, Weight: ${inputs.weightKg} kg`
      : `Height: ${inputs.heightFt} ft ${inputs.heightIn} in, Weight: ${inputs.weightLb} lb`,
    `BMI: ${formatNumber(bmi, 1)}${category ? ` (${category.label})` : ""}`,
    `Informational only.`,
  ];
  return parts.join("\n");
}

export default function BmiPanel({ onApi }) {
  const { toast } = useToast();
  const [inputs, setInputs] = useLocalStorageState("calc.bmi", defaultState);

  const validation = useMemo(() => validateBmiInputs(inputs), [inputs]);
  const bmi = useMemo(() => {
    if (!validation.ok) return null;
    const value = computeBmi(validation);
    return Number.isFinite(value) ? value : null;
  }, [validation]);

  const category = useMemo(() => (bmi == null ? null : bmiCategory(bmi)), [bmi]);

  useEffect(() => {
    if (!onApi) return;
    onApi({
      reset: () => setInputs(defaultState),
      hasResult: () => bmi != null,
      getCopyText: () => (bmi != null ? buildCopyText(inputs, bmi, category) : ""),
    });
  }, [bmi, category, inputs, onApi, setInputs]);

  const canCopy = bmi != null;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="p-4 lg:col-span-7 lg:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">BMI calculator</h2>
            <p className="mt-1 text-sm text-foreground/70">
              Body Mass Index estimate. Informational only.
            </p>
          </div>
          <div className="flex gap-1 rounded-full border border-border bg-muted p-1">
            {[
              { key: "metric", label: "Metric" },
              { key: "imperial", label: "Imperial" },
            ].map((u) => {
              const active = inputs.unit === u.key;
              return (
                <button
                  key={u.key}
                  type="button"
                  className={[
                    "h-8 rounded-full px-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active ? "bg-background" : "text-foreground/70 hover:bg-background/70",
                  ].join(" ")}
                  aria-pressed={active}
                  onClick={() => setInputs((s) => ({ ...s, unit: u.key }))}
                >
                  {u.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {inputs.unit === "metric" ? (
            <>
              <div>
                <label className="text-sm font-medium" htmlFor="bmi-heightcm">
                  Height (cm)
                </label>
                <Input
                  id="bmi-heightcm"
                  inputMode="decimal"
                  placeholder="e.g., 175"
                  value={inputs.heightCm}
                  onChange={(e) =>
                    setInputs((s) => ({ ...s, heightCm: e.target.value }))
                  }
                  aria-invalid={Boolean(validation.errors.heightCm)}
                  aria-describedby={validation.errors.heightCm ? "bmi-heightcm-err" : undefined}
                />
                {validation.errors.heightCm ? (
                  <p id="bmi-heightcm-err" className="mt-1 text-xs text-red-600">
                    {validation.errors.heightCm}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="bmi-weightkg">
                  Weight (kg)
                </label>
                <Input
                  id="bmi-weightkg"
                  inputMode="decimal"
                  placeholder="e.g., 70"
                  value={inputs.weightKg}
                  onChange={(e) =>
                    setInputs((s) => ({ ...s, weightKg: e.target.value }))
                  }
                  aria-invalid={Boolean(validation.errors.weightKg)}
                  aria-describedby={validation.errors.weightKg ? "bmi-weightkg-err" : undefined}
                />
                {validation.errors.weightKg ? (
                  <p id="bmi-weightkg-err" className="mt-1 text-xs text-red-600">
                    {validation.errors.weightKg}
                  </p>
                ) : null}
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-sm font-medium" htmlFor="bmi-heightft">
                  Height
                </label>
                <div className="mt-1 flex gap-2">
                  <Input
                    id="bmi-heightft"
                    className="flex-1"
                    inputMode="numeric"
                    placeholder="ft"
                    value={inputs.heightFt}
                    onChange={(e) =>
                      setInputs((s) => ({ ...s, heightFt: e.target.value }))
                    }
                    aria-invalid={Boolean(validation.errors.heightFt)}
                    aria-describedby={validation.errors.heightFt ? "bmi-heightft-err" : undefined}
                  />
                  <Input
                    className="flex-1"
                    inputMode="numeric"
                    placeholder="in"
                    value={inputs.heightIn}
                    onChange={(e) =>
                      setInputs((s) => ({ ...s, heightIn: e.target.value }))
                    }
                  />
                </div>
                {validation.errors.heightFt ? (
                  <p id="bmi-heightft-err" className="mt-1 text-xs text-red-600">
                    {validation.errors.heightFt}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="bmi-weightlb">
                  Weight (lb)
                </label>
                <Input
                  id="bmi-weightlb"
                  inputMode="decimal"
                  placeholder="e.g., 154"
                  value={inputs.weightLb}
                  onChange={(e) =>
                    setInputs((s) => ({ ...s, weightLb: e.target.value }))
                  }
                  aria-invalid={Boolean(validation.errors.weightLb)}
                  aria-describedby={validation.errors.weightLb ? "bmi-weightlb-err" : undefined}
                />
                {validation.errors.weightLb ? (
                  <p id="bmi-weightlb-err" className="mt-1 text-xs text-red-600">
                    {validation.errors.weightLb}
                  </p>
                ) : null}
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => setInputs(defaultState)}
            type="button"
          >
            Reset
          </Button>
          <Button
            variant="secondary"
            disabled={!canCopy}
            onClick={async () => {
              if (bmi == null) return;
              const text = buildCopyText(inputs, bmi, category);
              try {
                await navigator.clipboard.writeText(text);
                toast("Copied BMI summary.");
              } catch {
                toast("Copy failed.");
              }
            }}
            type="button"
          >
            Copy
          </Button>
          <Button
            variant="primary"
            disabled={!canCopy}
            onClick={async () => {
              if (bmi == null) return;
              const text = buildCopyText(inputs, bmi, category);
              try {
                if (navigator.share) {
                  await navigator.share({ title: "BMI summary", text });
                  toast("Shared.");
                  return;
                }
              } catch {
              }

              try {
                await navigator.clipboard.writeText(text);
                toast("Copied share text.");
              } catch {
                toast("Share failed.");
              }
            }}
            type="button"
          >
            Share
          </Button>
        </div>
      </Card>

      <Card className="p-4 lg:col-span-5 lg:p-6">
        <h3 className="text-sm font-semibold">Results</h3>
        {bmi != null ? (
          <div className="mt-4">
            <div className="rounded-2xl border border-border bg-muted p-4">
              <p className="text-xs text-foreground/70">BMI</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {formatNumber(bmi, 1)}
              </p>
              {category ? (
                <p className="mt-2 text-sm text-foreground/80">
                  {category.label} — {category.note}
                </p>
              ) : null}
            </div>
            <p className="mt-5 text-xs text-foreground/70">
              BMI is a screening metric and may not reflect body composition.
            </p>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-border p-4 text-sm text-foreground/70">
            Enter valid values to see results.
          </div>
        )}
      </Card>
    </div>
  );

}


