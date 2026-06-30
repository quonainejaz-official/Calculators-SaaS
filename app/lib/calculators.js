function toNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  if (typeof value !== "string") return NaN;
  const cleaned = value.replace(/[^0-9.+-]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function toInt(value) {
  const n = toNumber(value);
  if (!Number.isFinite(n)) return NaN;
  return Math.trunc(n);
}

export function validateLoanInputs(inputs) {
  const principal = toNumber(inputs.principal);
  const apr = toNumber(inputs.apr);
  const termValue = toNumber(inputs.termValue);

  const errors = {};

  if (!Number.isFinite(principal) || principal <= 0) {
    errors.principal = "Enter a principal greater than 0.";
  }

  if (!Number.isFinite(apr) || apr < 0 || apr > 100) {
    errors.apr = "Enter an APR between 0 and 100.";
  }

  if (!Number.isFinite(termValue) || termValue <= 0) {
    errors.termValue = "Enter a term greater than 0.";
  }

  const unit = inputs.termUnit === "months" ? "months" : "years";
  const months =
    unit === "years"
      ? Math.round(termValue * 12)
      : Math.round(termValue);

  if (!Number.isFinite(months) || months <= 0) {
    errors.termValue = "Enter a valid term.";
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    principal,
    apr,
    months,
  };
}

export function computeLoan({ principal, apr, months }) {
  const r = apr / 100 / 12;
  const n = months;
  if (r === 0) {
    const monthlyPayment = principal / n;
    const totalPayment = monthlyPayment * n;
    return {
      monthlyPayment,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }

  const pow = Math.pow(1 + r, n);
  const monthlyPayment = (principal * r * pow) / (pow - 1);
  const totalPayment = monthlyPayment * n;
  return {
    monthlyPayment,
    totalPayment,
    totalInterest: totalPayment - principal,
  };
}

function parseISODateToUTC(dateStr) {
  if (!dateStr) return null;
  const parts = String(dateStr).split("-");
  if (parts.length !== 3) return null;
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return null;
  const dt = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));
  if (!Number.isFinite(dt.getTime())) return null;
  return dt;
}

function addUtcYears(date, years) {
  return new Date(Date.UTC(date.getUTCFullYear() + years, date.getUTCMonth(), date.getUTCDate()));
}

function addUtcMonths(date, months) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth();
  const d = date.getUTCDate();
  const target = new Date(Date.UTC(y, m + months, 1));
  const daysInTargetMonth = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  const clampedDay = Math.min(d, daysInTargetMonth);
  return new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), clampedDay));
}

export function validateAgeInputs(inputs) {
  const dob = parseISODateToUTC(inputs.dob);
  const asOf = parseISODateToUTC(inputs.asOf);
  const errors = {};

  if (!dob) errors.dob = "Select a valid date of birth.";
  if (!asOf) errors.asOf = "Select a valid as-of date.";
  if (dob && asOf && dob.getTime() > asOf.getTime()) {
    errors.dob = "Date of birth must be on or before the as-of date.";
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    dob,
    asOf,
  };
}

export function computeAgeBreakdown(dobUtc, asOfUtc) {
  let years = asOfUtc.getUTCFullYear() - dobUtc.getUTCFullYear();
  let cursor = addUtcYears(dobUtc, years);
  if (cursor.getTime() > asOfUtc.getTime()) {
    years -= 1;
    cursor = addUtcYears(dobUtc, years);
  }

  let months = 0;
  for (let i = 1; i <= 12; i += 1) {
    const next = addUtcMonths(cursor, 1);
    if (next.getTime() <= asOfUtc.getTime()) {
      months += 1;
      cursor = next;
    } else {
      break;
    }
  }

  const msPerDay = 24 * 60 * 60 * 1000;
  const days = Math.floor((asOfUtc.getTime() - cursor.getTime()) / msPerDay);

  return { years, months, days };
}

export function validateBmiInputs(inputs) {
  const unit = inputs.unit === "imperial" ? "imperial" : "metric";
  const errors = {};

  if (unit === "metric") {
    const heightCm = toNumber(inputs.heightCm);
    const weightKg = toNumber(inputs.weightKg);

    if (!Number.isFinite(heightCm) || heightCm <= 0) errors.heightCm = "Enter a height greater than 0.";
    if (!Number.isFinite(weightKg) || weightKg <= 0) errors.weightKg = "Enter a weight greater than 0.";

    return {
      ok: Object.keys(errors).length === 0,
      errors,
      unit,
      heightCm,
      weightKg,
    };
  }

  const heightFt = toInt(inputs.heightFt);
  const heightIn = toInt(inputs.heightIn);
  const weightLb = toNumber(inputs.weightLb);

  const totalInches =
    (Number.isFinite(heightFt) ? heightFt : 0) * 12 +
    (Number.isFinite(heightIn) ? heightIn : 0);

  if (!Number.isFinite(totalInches) || totalInches <= 0) errors.heightFt = "Enter a height greater than 0.";
  if (!Number.isFinite(weightLb) || weightLb <= 0) errors.weightLb = "Enter a weight greater than 0.";

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    unit,
    totalInches,
    weightLb,
  };
}

export function computeBmi({ unit, heightCm, weightKg, totalInches, weightLb }) {
  if (unit === "metric") {
    const meters = heightCm / 100;
    const bmi = weightKg / (meters * meters);
    return bmi;
  }

  const bmi = (703 * weightLb) / (totalInches * totalInches);
  return bmi;
}

export function bmiCategory(bmi) {
  if (!Number.isFinite(bmi)) return null;
  if (bmi < 18.5) return { label: "Underweight", note: "Below the typical healthy range." };
  if (bmi < 25) return { label: "Normal", note: "Within the typical healthy range." };
  if (bmi < 30) return { label: "Overweight", note: "Above the typical healthy range." };
  return { label: "Obese", note: "Well above the typical healthy range." };
}

