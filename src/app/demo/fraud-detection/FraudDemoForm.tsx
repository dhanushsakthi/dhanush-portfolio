// Interactive fraud-check form — runs the exported decision tree
// entirely in the browser. Nothing is sent to a server.
"use client";

import { useState } from "react";
import {
  FRAUD_MODEL,
  predictFraudProbability,
} from "@/data/fraudModel";

const TRANSACTION_TYPES = FRAUD_MODEL.typeCategories;

interface FormState {
  transactionType: string;
  amount: string;
  usualAmount: string;
  isNewDevice: boolean;
  userTxCount: string;
  minutesSinceLast: string;
  beneficiaryTxCount: string;
}

const DEFAULT_FORM: FormState = {
  transactionType: "P2P",
  amount: "800",
  usualAmount: "800",
  isNewDevice: false,
  userTxCount: "1",
  minutesSinceLast: "300",
  beneficiaryTxCount: "1",
};

// Presets verified against the exported model:
// the legitimate one scores ~0% fraud, the suspicious one ~98%.
const LEGIT_PRESET: FormState = {
  transactionType: "P2P",
  amount: "800",
  usualAmount: "800",
  isNewDevice: false,
  userTxCount: "1",
  minutesSinceLast: "300",
  beneficiaryTxCount: "1",
};

const SUSPICIOUS_PRESET: FormState = {
  transactionType: "ATM Withdrawal",
  amount: "20000",
  usualAmount: "1000",
  isNewDevice: true,
  userTxCount: "3",
  minutesSinceLast: "10",
  beneficiaryTxCount: "2",
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none";
const labelClass = "mb-1 block text-sm font-semibold text-slate-700";

function toNumber(value: string, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export default function FraudDemoForm() {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [result, setResult] = useState<{
    probability: number;
    deviation: number;
  } | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function checkTransaction() {
    const amount = toNumber(form.amount, 800);
    const usualAmount = toNumber(form.usualAmount, 800);
    const probability = predictFraudProbability({
      amount,
      transactionType: form.transactionType,
      isNewDevice: form.isNewDevice,
      amountDeviationFromAvg: amount - usualAmount,
      userTransactionCount24h: toNumber(form.userTxCount, 1),
      timeSinceLastTransactionSeconds:
        toNumber(form.minutesSinceLast, 300) * 60,
      beneficiaryTransactionCount24h: toNumber(form.beneficiaryTxCount, 1),
    });
    setResult({ probability, deviation: amount - usualAmount });
  }

  function loadPreset(preset: FormState) {
    setForm(preset);
    setResult(null);
  }

  const probability = result?.probability ?? null;
  const isFraud = probability !== null && probability >= FRAUD_MODEL.threshold;

  return (
    <div>
      {/* Try-it presets */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => loadPreset(LEGIT_PRESET)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-accent hover:text-accent"
        >
          Try a normal transaction
        </button>
        <button
          type="button"
          onClick={() => loadPreset(SUSPICIOUS_PRESET)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-accent hover:text-accent"
        >
          Try a suspicious transaction
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="txn-type">
            Transaction type
          </label>
          <select
            id="txn-type"
            value={form.transactionType}
            onChange={(e) => set("transactionType", e.target.value)}
            className={inputClass}
          >
            {TRANSACTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="amount">
            Amount (₹)
          </label>
          <input
            id="amount"
            type="number"
            min="0"
            step="1"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="usual-amount">
            Your usual transaction amount (₹)
          </label>
          <input
            id="usual-amount"
            type="number"
            min="0"
            step="1"
            value={form.usualAmount}
            onChange={(e) => set("usualAmount", e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500">
            The model compares the amount with what you usually spend.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="new-device">
            New device?
          </label>
          <select
            id="new-device"
            value={form.isNewDevice ? "yes" : "no"}
            onChange={(e) => set("isNewDevice", e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No — my usual device</option>
            <option value="yes">Yes — a new device</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="user-txns">
            Your transactions in the last 24 hours
          </label>
          <input
            id="user-txns"
            type="number"
            min="0"
            step="1"
            value={form.userTxCount}
            onChange={(e) => set("userTxCount", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="minutes-since">
            Minutes since your last transaction
          </label>
          <input
            id="minutes-since"
            type="number"
            min="0"
            step="1"
            value={form.minutesSinceLast}
            onChange={(e) => set("minutesSinceLast", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="beneficiary-txns">
            Transactions the receiver got in the last 24 hours
          </label>
          <input
            id="beneficiary-txns"
            type="number"
            min="0"
            step="1"
            value={form.beneficiaryTxCount}
            onChange={(e) => set("beneficiaryTxCount", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={checkTransaction}
        className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
      >
        Check transaction
      </button>

      {result && probability !== null && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Model result
          </p>
          <p className="mt-2 text-3xl font-bold text-navy">
            {(probability * 100).toFixed(1)}% fraud probability
          </p>
          {/* Probability bar */}
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full ${isFraud ? "bg-red-500" : "bg-emerald-500"}`}
              style={{ width: `${Math.max(probability * 100, 2)}%` }}
            />
          </div>
          <p
            className={`mt-3 text-base font-semibold ${isFraud ? "text-red-600" : "text-emerald-700"}`}
          >
            {isFraud
              ? "Likely fraud — flag this transaction for review."
              : "Looks legitimate — no fraud signal from the model."}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Amount vs your usual spend:{" "}
            {result.deviation >= 0 ? "+" : "−"}₹
            {Math.abs(result.deviation).toLocaleString("en-IN")}. Verdict uses
            a 50% threshold: at or above 50% the model calls it fraud.
          </p>
        </div>
      )}
    </div>
  );
}
