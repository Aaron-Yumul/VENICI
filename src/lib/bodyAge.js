// Body Age estimator (front-end preview).
//
// Method: every factor is turned into a relative mortality risk (RR) against a reference adult of the same sex.
// The log-RRs are added up and converted to years with the Gompertz law (adult mortality rises roughly 9% per year of age),
// so "+1 log unit of risk" is about 11 years. Required inputs always count; recommended inputs count when provided and
// raise the accuracy level. RR values are rounded figures from published meta-analyses (resting heart rate, physical
// activity, sleep duration, diet quality, BMI and waist-to-height, blood pressure, smoking). It is a population-level
// estimate, not a clinical test: have the final coefficients reviewed before presenting them as validated.

const SLOPE = 0.09;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const SEX = [{ v: "male", label: "Male" }, { v: "female", label: "Female" }];
export const EXERCISE = [{ v: "none", label: "None" }, { v: "1-2", label: "1–2 days" }, { v: "3-4", label: "3–4 days" }, { v: "5+", label: "5+ days" }];
export const DIET = [{ v: "poor", label: "Poor" }, { v: "fair", label: "Fair" }, { v: "good", label: "Good" }, { v: "excellent", label: "Excellent" }];
export const SMOKING = [{ v: "never", label: "Never" }, { v: "former", label: "Former smoker/vaper" }, { v: "occasional", label: "Occasionally" }, { v: "regular", label: "Regularly" }, { v: "daily", label: "Daily" }];

const RR_EXERCISE = { none: 1.0, "1-2": 0.82, "3-4": 0.72, "5+": 0.7 }; // reference: 1–2 days
const RR_DIET = { poor: 1.15, fair: 1.05, good: 0.95, excellent: 0.88 }; // reference: fair
const RR_SMOKING = { never: 1.0, former: 1.2, occasional: 1.45, regular: 1.8, daily: 2.3 };

const LABELS = { rhr: "Resting heart rate", exercise: "Weekly exercise", sleep: "Sleep", diet: "Diet quality", body: "Weight and waist", bp: "Blood pressure", smoking: "Smoking / vaping" };
const TIPS = {
  rhr: "Regular cardio tends to lower resting heart rate over time.",
  exercise: "More active days each week is your biggest lever.",
  sleep: "Moving toward 7–8 hours a night would help.",
  diet: "A better diet quality score would help.",
  body: "Moving weight and waist toward a healthy range would help.",
  bp: "Your blood pressure is pulling the number up. Worth discussing with a health professional.",
  smoking: "Not smoking or vaping has the largest single effect.",
};

export const ageFromDob = (dob, now = new Date()) => { const d = new Date(dob); return isNaN(d) ? NaN : (now - d) / (365.2425 * 864e5); };

export function verdict(offset) {
  const a = Math.abs(offset);
  if (a < 0.5) return "right on your age";
  const y = a.toFixed(1).replace(/\.0$/, "");
  return `${y} ${y === "1" ? "year" : "years"} ${offset < 0 ? "younger" : "older"} than your age`;
}

export function sampleProfile() {
  const d = new Date(); d.setFullYear(d.getFullYear() - 34);
  return { dob: d.toISOString().slice(0, 10), sex: "male", height: "178", weight: "76", rhr: "60", exercise: "3-4", sleep: "7.5", diet: "good", sysBp: "118", diaBp: "76", waist: "84", smoking: "never" };
}

export function calculateBodyAge(inp, now = new Date()) {
  const n = (k) => (inp[k] === "" || inp[k] == null ? NaN : Number(inp[k]));
  const age = ageFromDob(inp.dob, now), h = n("height"), w = n("weight"), rhr = n("rhr"), sleep = n("sleep");
  const sys = n("sysBp"), dia = n("diaBp"), waist = n("waist");
  const hasBp = !isNaN(sys) && !isNaN(dia), hasWaist = !isNaN(waist), hasSmoke = !!RR_SMOKING[inp.smoking];
  const e = {};
  if (!(age >= 18 && age <= 90)) e.dob = "Enter a date of birth for an age between 18 and 90.";
  if (!["male", "female"].includes(inp.sex)) e.sex = "Choose one.";
  if (!(h >= 120 && h <= 230)) e.height = "Height in cm, 120 to 230.";
  if (!(w >= 30 && w <= 250)) e.weight = "Weight in kg, 30 to 250.";
  if (!(rhr >= 35 && rhr <= 130)) e.rhr = "Resting heart rate, 35 to 130 bpm.";
  if (!RR_EXERCISE[inp.exercise]) e.exercise = "Choose one.";
  if (!(sleep >= 3 && sleep <= 14)) e.sleep = "Hours per night, 3 to 14.";
  if (!RR_DIET[inp.diet]) e.diet = "Choose one.";
  if (isNaN(sys) !== isNaN(dia)) e.bp = "Enter both numbers, or leave both empty.";
  else if (hasBp && !(sys >= 80 && sys <= 220 && dia >= 40 && dia <= 140 && dia < sys)) e.bp = "Check the values, for example 120 / 80.";
  if (hasWaist && !(waist >= 40 && waist <= 200)) e.waist = "Waist in cm, 40 to 200.";
  if (Object.keys(e).length) return { valid: false, errors: e };

  const female = inp.sex === "female";
  const atten = age <= 60 ? 1 : clamp(1 - (age - 60) * 0.016, 0.6, 1); // relative effects fade in older age
  const yrs = (lr) => (lr / SLOPE) * atten;

  // Resting heart rate: about +9% mortality per +10 bpm; benefit below reference is capped.
  const lrRhr = clamp(rhr - (female ? 69 : 66), -14, 60) * 0.0086;
  // Exercise days per week against the 1–2 day reference.
  const lrEx = Math.log(RR_EXERCISE[inp.exercise] / RR_EXERCISE["1-2"]);
  // Sleep: U-shaped, best at 7–8 hours.
  const lrSleep = sleep < 7 ? (7 - Math.max(sleep, 4)) * 0.058 : sleep > 8 ? (Math.min(sleep, 10) - 8) * 0.09 : 0;
  const lrDiet = Math.log(RR_DIET[inp.diet] / RR_DIET.fair);
  // Body composition: BMI is U-shaped; waist-to-height ratio is blended in when a waist is given to limit double counting.
  const bmi = w / (h / 100) ** 2;
  const bmiTerm = bmi < 18.5 ? Math.min(0.45, (18.5 - bmi) * 0.12) : bmi > 25 ? Math.min(0.7, (bmi - 25) * 0.05) : 0;
  const whtr = waist / h, waistTerm = whtr > 0.5 ? Math.min(0.8, 3.36 * (whtr - 0.5)) : 0;
  const lrBody = hasWaist ? 0.5 * bmiTerm + 0.5 * waistTerm : bmiTerm;
  // Blood pressure: the larger of the systolic and diastolic effects.
  const lrBp = hasBp ? Math.max(clamp(sys - (female ? 112 : 115), 0, 70) * 0.0131, clamp(dia - 75, 0, 45) * 0.0223) : 0;
  const lrSmoke = hasSmoke ? Math.log(RR_SMOKING[inp.smoking]) : 0;

  const raw = [["rhr", lrRhr, true], ["exercise", lrEx, true], ["sleep", lrSleep, true], ["diet", lrDiet, true], ["body", lrBody, true], ["bp", lrBp, hasBp], ["smoking", lrSmoke, hasSmoke]];
  const factors = raw.map(([key, lr, provided]) => ({ key, provided, years: provided ? yrs(lr) : 0, label: key === "body" && !hasWaist ? "Weight (BMI)" : LABELS[key] }));
  const offset = clamp(factors.reduce((s, f) => s + f.years, 0), -15, 20);
  const given = [hasBp, hasWaist, hasSmoke].filter(Boolean).length;
  const worst = factors.filter((f) => f.provided).sort((a, b) => b.years - a.years)[0];
  return {
    valid: true, errors: {}, chronAge: Math.floor(age), bodyAge: Math.max(18, Math.round(age + offset)), offset,
    factors: factors.sort((a, b) => Math.abs(b.years) - Math.abs(a.years)),
    missing: [!hasBp && "blood pressure", !hasWaist && "waist circumference", !hasSmoke && "smoking status"].filter(Boolean),
    accuracy: { level: given === 3 ? "detailed" : given ? "good" : "basic", given },
    tip: worst && worst.years >= 0.5 ? TIPS[worst.key] : "Nothing is pulling your number up. Keep your habits steady.",
  };
}
