"use client";

import { useEffect, useMemo } from "react";
import useLocalStorageState from "../../hooks/useLocalStorageState";
import { computeAgeBreakdown, validateAgeInputs } from "../../lib/calculators";
import { toISODate } from "../../lib/format";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useToast } from "../ToastProvider";

function buildCopyText(inputs, breakdown) {
  const parts = [
    `Age summary`,
    `Date of birth: ${inputs.dob}`,
    `As of: ${inputs.asOf}`,
    `Age: ${breakdown.years} years, ${breakdown.months} months, ${breakdown.days} days`,
    `Informational only.`,
  ];
  return parts.join("\n");
}

export default function AgePanel({ onApi }) {
  const { toast } = useToast();
  const today = useMemo(() => toISODate(new Date()), []);

  const [inputs, setInputs] = useLocalStorageState("calc.age", {
    dob: "",
    asOf: today,
  });

  const validation = useMemo(() => validateAgeInputs(inputs), [inputs]);
  const breakdown = useMemo(() => {
    if (!validation.ok) return null;
    return computeAgeBreakdown(validation.dob, validation.asOf);
  }, [validation]);

  useEffect(() => {
    if (!onApi) return;
    onApi({
      reset: () => setInputs({ dob: "", asOf: today }),
      hasResult: () => Boolean(breakdown),
      getCopyText: () => (breakdown ? buildCopyText(inputs, breakdown) : ""),
    });
  }, [breakdown, inputs, onApi, setInputs, today]);

  const canCopy = Boolean(breakdown);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="p-4 lg:col-span-7 lg:p-6">
        <h2 className="text-base font-semibold">Age calculator</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Calculates a calendar-based age breakdown.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium" htmlFor="age-dob">
              Date of birth
            </label>
            <Input
              id="age-dob"
              type="date"
              value={inputs.dob}
              onChange={(e) => setInputs((s) => ({ ...s, dob: e.target.value }))}
              aria-invalid={Boolean(validation.errors.dob)}
              aria-describedby={validation.errors.dob ? "age-dob-err" : undefined}
            />
            {validation.errors.dob ? (
              <p id="age-dob-err" className="mt-1 text-xs text-red-600">
                {validation.errors.dob}
              </p>
            ) : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="age-asof">
              As of
            </label>
            <Input
              id="age-asof"
              type="date"
              value={inputs.asOf}
              onChange={(e) => setInputs((s) => ({ ...s, asOf: e.target.value }))}
              aria-invalid={Boolean(validation.errors.asOf)}
              aria-describedby={validation.errors.asOf ? "age-asof-err" : undefined}
            />
            {validation.errors.asOf ? (
              <p id="age-asof-err" className="mt-1 text-xs text-red-600">
                {validation.errors.asOf}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => setInputs({ dob: "", asOf: today })}
            type="button"
          >
            Reset
          </Button>
          <Button
            variant="secondary"
            disabled={!canCopy}
            onClick={async () => {
              if (!breakdown) return;
              const text = buildCopyText(inputs, breakdown);
              try {
                await navigator.clipboard.writeText(text);
                toast("Copied age summary.");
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
              if (!breakdown) return;
              const text = buildCopyText(inputs, breakdown);
              try {
                if (navigator.share) {
                  await navigator.share({ title: "Age summary", text });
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
        {breakdown ? (
          <div className="mt-4">
            <div className="rounded-2xl border border-border bg-muted p-4">
              <p className="text-xs text-foreground/70">Age</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {breakdown.years} years
              </p>
              <p className="mt-2 text-sm text-foreground/80">
                {breakdown.months} months, {breakdown.days} days
              </p>
            </div>
            <p className="mt-5 text-xs text-foreground/70">
              Uses calendar differences; results can vary by definition.
            </p>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-border p-4 text-sm text-foreground/70">
            Select dates to see your age.
          </div>
        )}
      </Card>
    </div>
  );

}


