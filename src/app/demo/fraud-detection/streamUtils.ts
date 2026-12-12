// ============================================================
// Simulated live transaction stream for the fraud demo.
//
// The stream is SIMULATED: transactions are generated in the
// browser from plausible UPI-style distributions that match the
// training dataset's features. Every transaction is scored by
// the REAL exported model (predictFraudProbability) — verdicts
// are never hardcoded or random. A "suspicious" transaction is
// built from feature values that genuinely trigger the tree
// (large amount vs usual spend, new device, high velocity);
// if it still scores below the fraud threshold, the features
// are escalated and it is re-scored, up to a few tries.
// ============================================================

import {
  predictFraudProbability,
  type FraudCheckInput,
} from "@/data/fraudModel";

export type Verdict = "Approved" | "Flagged" | "Blocked";

export interface StreamTransaction {
  id: string;
  seq: number;
  time: string;
  receiver: string;
  usualAmount: number;
  input: FraudCheckInput;
  probability: number;
  latencyMs: number;
  verdict: Verdict;
  reasons: string[];
}

export function verdictFor(probability: number): Verdict {
  if (probability >= 0.9) return "Blocked";
  if (probability >= 0.5) return "Flagged";
  return "Approved";
}

// ---- small random helpers ----

function randFloat(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function randInt(min: number, max: number): number {
  return Math.floor(randFloat(min, max + 1));
}

function pickWeighted<T>(entries: [T, number][]): T {
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let roll = Math.random() * total;
  for (const [value, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return value;
  }
  return entries[entries.length - 1][0];
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// Box–Muller: roughly normal value, clamped to a sane range.
function randNormal(mean: number, std: number, min: number, max: number): number {
  const u1 = Math.max(Math.random(), 1e-9);
  const u2 = Math.random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.min(max, Math.max(min, mean + z * std));
}

// Usual spend for a simulated account — mostly small UPI amounts.
function randomUsualAmount(): number {
  const value = Math.exp(randNormal(Math.log(1200), 0.9, Math.log(100), Math.log(12000)));
  return Math.round(value / 10) * 10;
}

function randomUserTxCount(): number {
  const roll = Math.random();
  if (roll < 0.85) return 1;
  if (roll < 0.97) return 2;
  return 3;
}

function randomBeneficiaryTxCount(): number {
  const roll = Math.random();
  if (roll < 0.85) return 1;
  if (roll < 0.97) return 2;
  return 3;
}

function receiverFor(type: string): string {
  switch (type) {
    case "P2P":
      return `To UPI •••• ${randInt(1000, 9999)}`;
    case "P2M":
      return pick([
        "Local Grocery",
        "Pharmacy",
        "Petrol Bunk",
        "Restaurant",
        "Mobile Recharge",
        "Tea Stall",
      ]);
    case "Online Shopping":
      return pick(["Amazon", "Flipkart", "Meesho", "Swiggy", "Zomato"]);
    case "Bill Payment":
      return pick([
        "Electricity Board",
        "Water Bill",
        "Broadband",
        "Gas Booking",
      ]);
    case "ATM Withdrawal":
      return pick(["ATM — Salem", "ATM — Chennai", "ATM — Nagapattinam"]);
    case "Salary":
      return "Employer — Monthly Salary";
    default:
      return "UPI payment";
  }
}

const LEGIT_TYPE_WEIGHTS: [string, number][] = [
  ["P2P", 0.32],
  ["P2M", 0.24],
  ["Online Shopping", 0.18],
  ["Bill Payment", 0.12],
  ["ATM Withdrawal", 0.09],
  ["Salary", 0.05],
];

// ---- feature builders ----

function legitFeatures(): { input: FraudCheckInput; usualAmount: number } {
  const type = pickWeighted(LEGIT_TYPE_WEIGHTS);
  const usualAmount = randomUsualAmount();
  // Amount stays near the usual spend, so the deviation stays small.
  let amount = Math.round((usualAmount * randFloat(0.25, 1.9)) / 10) * 10;
  amount = Math.max(10, Math.min(amount, usualAmount + 3500));
  const beneficiaryTxCount = randomBeneficiaryTxCount();
  // When the receiver is busy, keep the amount at or above usual:
  // the tree otherwise treats "small amount, busy receiver" as
  // suspicious, which is not how a normal payment looks.
  if (beneficiaryTxCount >= 2) {
    amount = Math.round((usualAmount * randFloat(1.0, 1.6)) / 10) * 10;
  }
  return {
    usualAmount,
    input: {
      amount,
      transactionType: type,
      isNewDevice: Math.random() < 0.1,
      amountDeviationFromAvg: amount - usualAmount,
      userTransactionCount24h: randomUserTxCount(),
      // At least 10 minutes since the last transaction: bursts
      // seconds apart are exactly what the model flags.
      timeSinceLastTransactionSeconds: Math.round(
        (10 + Math.random() * 600) * 60,
      ),
      beneficiaryTransactionCount24h: beneficiaryTxCount,
    },
  };
}

function suspiciousFeatures(): { input: FraudCheckInput; usualAmount: number } {
  const type = pickWeighted([
    ["ATM Withdrawal", 0.45],
    ["Online Shopping", 0.3],
    ["P2P", 0.15],
    ["P2M", 0.1],
  ] as [string, number][]);
  const usualAmount = randInt(500, 2000);
  // Amount vs usual spend is the trigger, but it has a sweet
  // spot: a deviation of roughly ₹10,000–₹27,500 puts the
  // transaction on the fraud branch of the tree. Go far beyond
  // that and the tree's far-right leaves score it legitimate —
  // a quirk of the synthetic training data, not real fraud logic.
  const amount = Math.round(randInt(12000, 28000) / 100) * 100;
  return {
    usualAmount,
    input: {
      amount,
      transactionType: type,
      isNewDevice: Math.random() < 0.85,
      amountDeviationFromAvg: amount - usualAmount,
      userTransactionCount24h: randInt(2, 4),
      // 8–25 minutes: fast enough to look like a burst, slow
      // enough to stay on the fraud branch of the tree.
      timeSinceLastTransactionSeconds: randInt(8, 25) * 60,
      beneficiaryTransactionCount24h: randInt(2, 4),
    },
  };
}

// ---- reasons: derived from the actual feature values ----

export function describeReasons(input: FraudCheckInput): string[] {
  const reasons: string[] = [];
  const deviation = input.amountDeviationFromAvg;
  if (deviation >= 10000) {
    reasons.push(
      `₹${Math.round(deviation).toLocaleString("en-IN")} above usual spend`,
    );
  } else if (deviation >= 4000) {
    reasons.push("Amount well above usual spend");
  }
  if (input.isNewDevice) reasons.push("New device");
  if (input.userTransactionCount24h >= 3) {
    reasons.push(
      `${input.userTransactionCount24h} transactions in 24h (high velocity)`,
    );
  }
  const minutes = input.timeSinceLastTransactionSeconds / 60;
  if (minutes < 5) {
    reasons.push(`Only ${Math.round(minutes)} min since last transaction`);
  }
  if (input.beneficiaryTransactionCount24h >= 3) {
    reasons.push(
      `Receiver got ${input.beneficiaryTransactionCount24h} transactions in 24h`,
    );
  }
  if (input.transactionType === "ATM Withdrawal" && input.amount >= 10000) {
    reasons.push("Large ATM withdrawal");
  }
  if (input.amount >= 20000) {
    reasons.push(
      `Large amount (₹${input.amount.toLocaleString("en-IN")})`,
    );
  }
  if (reasons.length === 0) {
    reasons.push("Unusual pattern for this account");
  }
  return reasons.slice(0, 3);
}

// ---- one scored transaction ----

function score(input: FraudCheckInput): { probability: number; latencyMs: number } {
  const start = performance.now();
  const probability = predictFraudProbability(input);
  const latencyMs = performance.now() - start;
  return { probability, latencyMs };
}

export function createStreamTransaction(
  seq: number,
  kind: "legit" | "suspicious",
): StreamTransaction {
  let built =
    kind === "suspicious" ? suspiciousFeatures() : legitFeatures();
  let { probability, latencyMs } = score(built.input);

  // A planted suspicious transaction must genuinely look
  // suspicious to the model: move its features into the range
  // the tree flags (deviation around ₹12,000–₹18,000, new
  // device, 15 minutes since the last transaction) and re-score,
  // up to a few tries. Bigger is NOT more suspicious here —
  // extreme deviations land on a legitimate leaf of this tree.
  let attempts = 0;
  while (kind === "suspicious" && probability < 0.5 && attempts < 3) {
    attempts += 1;
    const input = built.input;
    input.amount = built.usualAmount + 12000 + attempts * 3000;
    input.amountDeviationFromAvg = input.amount - built.usualAmount;
    input.isNewDevice = true;
    input.timeSinceLastTransactionSeconds = 15 * 60;
    input.beneficiaryTransactionCount24h = 3;
    input.userTransactionCount24h = 3;
    ({ probability, latencyMs } = score(input));
  }

  const verdict = verdictFor(probability);
  return {
    id: `TXN-${847000 + seq}`,
    seq,
    time: new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }),
    receiver: receiverFor(built.input.transactionType),
    usualAmount: built.usualAmount,
    input: built.input,
    probability,
    latencyMs,
    verdict,
    reasons: verdict === "Approved" ? [] : describeReasons(built.input),
  };
}
