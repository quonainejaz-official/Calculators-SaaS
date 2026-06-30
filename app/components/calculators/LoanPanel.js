"use client";

import { useEffect, useMemo } from "react";
import useLocalStorageState from "../../hooks/useLocalStorageState";
import { computeLoan, validateLoanInputs } from "../../lib/calculators";
import { formatCurrency, formatPercent } from "../../lib/format";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
import { useToast } from "../ToastProvider";

const defaultState = {
  principal: "",
  apr: "",
  termValue: "",
  termUnit: "years",
  startDate: "",
  currency: "USD",
};

function buildCopyText(inputs, computed) {
  const parts = [
    `Loan summary`,
    `Principal: ${inputs.principal}`,
    `APR: ${inputs.apr}%`,
    `Term: ${inputs.termValue} ${inputs.termUnit}`,
    inputs.startDate ? `Start date: ${inputs.startDate}` : null,
    `Monthly payment: ${computed.monthlyPayment}`,
    `Total paid: ${computed.totalPayment}`,
    `Total interest: ${computed.totalInterest}`,
    `Informational only.`,
  ].filter(Boolean);
  return parts.join("\n");
}

export default function LoanPanel({ onApi }) {
  const { toast } = useToast();
  const [inputs, setInputs] = useLocalStorageState("calc.loan", defaultState);

  const validation = useMemo(() => validateLoanInputs(inputs), [inputs]);
  const result = useMemo(() => {
    if (!validation.ok) return null;
    return computeLoan({
      principal: validation.principal,
      apr: validation.apr,
      months: validation.months,
    });
  }, [validation]);

  const formatted = useMemo(() => {
    if (!result) return null;
    return {
      monthlyPayment: formatCurrency(result.monthlyPayment, inputs.currency),
      totalPayment: formatCurrency(result.totalPayment, inputs.currency),
      totalInterest: formatCurrency(result.totalInterest, inputs.currency),
    };
  }, [result, inputs.currency]);

  const canCopy = Boolean(formatted);

  useEffect(() => {
    if (!onApi) return;
    onApi({
      reset: () => setInputs(defaultState),
      hasResult: () => Boolean(formatted),
      getCopyText: () => (formatted ? buildCopyText(inputs, formatted) : ""),
    });
  }, [formatted, inputs, onApi, setInputs]);

  useEffect(() => {
    if (!inputs.currency) setInputs((s) => ({ ...s, currency: "USD" }));
  }, [inputs.currency, setInputs]);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="p-4 lg:col-span-7 lg:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">Loan calculator</h2>
            <p className="mt-1 text-sm text-foreground/70">
              Estimates amortized monthly payments. Informational only.
            </p>
          </div>
          <div className="w-28">
            <Select
              aria-label="Currency"
              value={inputs.currency}
              onChange={(e) => setInputs((s) => ({ ...s, currency: e.target.value }))}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="CAD">CAD</option>
              <option value="AUD">AUD</option>
            </Select>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium" htmlFor="loan-principal">
              Principal
            </label>
            <Input
              id="loan-principal"
              inputMode="decimal"
              placeholder="e.g., 250000"
              value={inputs.principal}
              onChange={(e) => setInputs((s) => ({ ...s, principal: e.target.value }))}
              aria-invalid={Boolean(validation.errors.principal)}
              aria-describedby={validation.errors.principal ? "loan-principal-err" : undefined}
            />
            {validation.errors.principal ? (
              <p id="loan-principal-err" className="mt-1 text-xs text-red-600">
                {validation.errors.principal}
              </p>
            ) : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="loan-apr">
              APR (%)
            </label>
            <Input
              id="loan-apr"
              inputMode="decimal"
              placeholder="e.g., 6.5"
              value={inputs.apr}
              onChange={(e) => setInputs((s) => ({ ...s, apr: e.target.value }))}
              aria-invalid={Boolean(validation.errors.apr)}
              aria-describedby={validation.errors.apr ? "loan-apr-err" : undefined}
            />
            {validation.errors.apr ? (
              <p id="loan-apr-err" className="mt-1 text-xs text-red-600">
                {validation.errors.apr}
              </p>
            ) : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="loan-term">
              Term
            </label>
            <div className="mt-1 flex gap-2">
              <Input
                id="loan-term"
                className="flex-1"
                inputMode="decimal"
                placeholder={inputs.termUnit === "years" ? "e.g., 30" : "e.g., 360"}
                value={inputs.termValue}
                onChange={(e) =>
                  setInputs((s) => ({ ...s, termValue: e.target.value }))
                }
                aria-invalid={Boolean(validation.errors.termValue)}
                aria-describedby={validation.errors.termValue ? "loan-term-err" : undefined}
              />
              <Select
                aria-label="Term unit"
                className="w-32"
                value={inputs.termUnit}
                onChange={(e) =>
                  setInputs((s) => ({ ...s, termUnit: e.target.value }))
                }
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </Select>
            </div>
            {validation.errors.termValue ? (
              <p id="loan-term-err" className="mt-1 text-xs text-red-600">
                {validation.errors.termValue}
              </p>
            ) : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="loan-start">
              Start date (optional)
            </label>
            <Input
              id="loan-start"
              type="date"
              value={inputs.startDate}
              onChange={(e) => setInputs((s) => ({ ...s, startDate: e.target.value }))}
            />
          </div>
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
              if (!formatted) return;
              const text = buildCopyText(inputs, formatted);
              try {
                await navigator.clipboard.writeText(text);
                toast("Copied loan summary.");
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
              if (!formatted) return;
              const text = buildCopyText(inputs, formatted);
              try {
                if (navigator.share) {
                  await navigator.share({ title: "Loan summary", text });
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
        {formatted ? (
          <div className="mt-4">
            <div className="rounded-2xl border border-border bg-muted p-4">
              <p className="text-xs text-foreground/70">Monthly payment</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {formatted.monthlyPayment}
              </p>
              <p className="mt-2 text-xs text-foreground/70">
                APR {formatPercent(validation.apr, 2)} • {validation.months} months
              </p>
            </div>

            <dl className="mt-4 grid gap-3">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-foreground/70">Total paid</dt>
                <dd className="text-sm font-medium">{formatted.totalPayment}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-foreground/70">Total interest</dt>
                <dd className="text-sm font-medium">{formatted.totalInterest}</dd>
              </div>
            </dl>

            <p className="mt-5 text-xs text-foreground/70">
              Small rounding differences may occur across calculators.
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


