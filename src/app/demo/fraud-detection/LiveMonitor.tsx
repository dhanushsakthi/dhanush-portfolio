// ============================================================
// Real-time transaction monitor — simulated live stream.
//
// Transactions are GENERATED in the browser (see
// streamUtils.ts) and every one is scored by the real exported
// decision-tree model. The stream is labelled SIMULATED
// throughout: this is not real bank traffic.
// ============================================================
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FRAUD_MODEL } from "@/data/fraudModel";
import {
  createStreamTransaction,
  verdictFor,
  type StreamTransaction,
  type Verdict,
} from "./streamUtils";

type Speed = "slow" | "normal" | "fast";

const SPEED_MS: Record<Speed, number> = {
  slow: 2000,
  normal: 1000,
  fast: 400,
};

const SPEED_LABELS: Record<Speed, string> = {
  slow: "Slow (2s)",
  normal: "Normal (1s)",
  fast: "Fast (0.4s)",
};

const MAX_STREAM_ROWS = 40;
const MAX_ALERTS = 12;
const MAX_BUCKETS = 12;
const BUCKET_SIZE = 10;

interface Stats {
  processed: number;
  flagged: number;
  blocked: number;
  latencySum: number;
}

const EMPTY_STATS: Stats = {
  processed: 0,
  flagged: 0,
  blocked: 0,
  latencySum: 0,
};

interface Bucket {
  startSeq: number;
  legit: number;
  flagged: number;
}

const badgeClass: Record<Verdict, string> = {
  Approved:
    "rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700",
  Flagged:
    "rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700",
  Blocked:
    "rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700",
};

function KpiCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold text-navy">{value}</p>
      <p className="mt-0.5 text-xs text-slate-500">{sub}</p>
    </div>
  );
}

export default function LiveMonitor() {
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState<Speed>("normal");
  const [txns, setTxns] = useState<StreamTransaction[]>([]);
  const [alerts, setAlerts] = useState<StreamTransaction[]>([]);
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);
  const [buckets, setBuckets] = useState<Bucket[]>([]);

  const seqRef = useRef(0);
  // Randomised only inside tick()/reset() (client-side effects and
  // handlers) — never during render, so prerendering stays stable.
  const nextSuspiciousInRef = useRef(10);
  const bucketCountRef = useRef(0);
  const bucketsRef = useRef<Bucket[]>([]);

  const tick = useCallback(() => {
    seqRef.current += 1;
    const seq = seqRef.current;
    nextSuspiciousInRef.current -= 1;
    const suspicious = nextSuspiciousInRef.current <= 0;
    if (suspicious) {
      nextSuspiciousInRef.current = 8 + Math.floor(Math.random() * 5);
    }
    const txn = createStreamTransaction(seq, suspicious ? "suspicious" : "legit");
    const isFlag = txn.verdict !== "Approved";

    setTxns((prev) => [txn, ...prev].slice(0, MAX_STREAM_ROWS));
    if (isFlag) {
      setAlerts((prev) => [txn, ...prev].slice(0, MAX_ALERTS));
    }
    setStats((prev) => ({
      processed: prev.processed + 1,
      flagged: prev.flagged + (isFlag ? 1 : 0),
      blocked: prev.blocked + (txn.verdict === "Blocked" ? 1 : 0),
      latencySum: prev.latencySum + txn.latencyMs,
    }));

    const list = bucketsRef.current;
    const last = list[list.length - 1];
    if (!last || bucketCountRef.current >= BUCKET_SIZE) {
      list.push({ startSeq: txn.seq, legit: 0, flagged: 0 });
      bucketCountRef.current = 0;
    }
    const current = list[list.length - 1];
    if (isFlag) current.flagged += 1;
    else current.legit += 1;
    bucketCountRef.current += 1;
    if (list.length > MAX_BUCKETS) {
      list.splice(0, list.length - MAX_BUCKETS);
    }
    setBuckets([...list]);
  }, []);

  useEffect(() => {
    if (!running) return;
    tick();
    const id = setInterval(tick, SPEED_MS[speed]);
    return () => clearInterval(id);
  }, [running, speed, tick]);

  function reset() {
    seqRef.current = 0;
    nextSuspiciousInRef.current = 8 + Math.floor(Math.random() * 5);
    bucketCountRef.current = 0;
    bucketsRef.current = [];
    setTxns([]);
    setAlerts([]);
    setStats(EMPTY_STATS);
    setBuckets([]);
  }

  const metrics = FRAUD_MODEL.metrics;
  const fraudRate =
    stats.processed > 0
      ? ((stats.flagged / stats.processed) * 100).toFixed(1)
      : "—";
  const avgLatency =
    stats.processed > 0
      ? `${(stats.latencySum / stats.processed).toFixed(2)} ms`
      : "—";

  return (
    <div>
      {/* KPI dashboard */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <KpiCard
          label="Processed"
          value={stats.processed.toLocaleString("en-IN")}
          sub="this session"
        />
        <KpiCard
          label="Flagged"
          value={stats.flagged.toLocaleString("en-IN")}
          sub={`of which blocked: ${stats.blocked}`}
        />
        <KpiCard
          label="Session fraud rate"
          value={stats.processed > 0 ? `${fraudRate}%` : "—"}
          sub="flagged / processed"
        />
        <KpiCard
          label="Avg scoring latency"
          value={avgLatency}
          sub="measured in-browser"
        />
        <KpiCard
          label="Model precision"
          value={`${(metrics.precision * 100).toFixed(1)}%`}
          sub="held-out test set"
        />
        <KpiCard
          label="Model recall"
          value={`${(metrics.recall * 100).toFixed(1)}%`}
          sub="held-out test set"
        />
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          {running ? "Pause stream" : "Start stream"}
        </button>
        <div
          className="flex overflow-hidden rounded-lg border border-slate-300"
          role="group"
          aria-label="Stream speed"
        >
          {(Object.keys(SPEED_LABELS) as Speed[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSpeed(key)}
              aria-pressed={speed === key}
              className={`px-3 py-2.5 text-sm font-semibold ${
                speed === key
                  ? "bg-navy text-white"
                  : "bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {SPEED_LABELS[key]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-accent hover:text-accent"
        >
          Reset session
        </button>
        <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              running ? "animate-pulse bg-emerald-500" : "bg-slate-400"
            }`}
          />
          {running ? "SIMULATED LIVE STREAM" : "STREAM PAUSED — SIMULATED DATA"}
        </span>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Simulated data: transactions are generated in your browser from the
        same feature distributions as the training data — this is not real
        bank traffic. Every transaction is scored by the real model, and a
        suspicious pattern is injected roughly every 8–12 transactions.
      </p>

      {/* Stream + alerts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Live stream */}
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white lg:col-span-2">
          <div className="border-b border-slate-200 px-4 py-3">
            <h3 className="text-sm font-bold text-navy">
              Live transaction stream
            </h3>
            <p className="text-xs text-slate-500">
              Newest first — each row scored by the model as it arrives.
            </p>
          </div>
          <div className="max-h-[480px] overflow-y-auto">
            {txns.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                Starting the stream…
              </p>
            ) : (
              txns.map((txn, i) => (
                <div
                  key={txn.id}
                  className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-slate-100 px-4 py-3 text-sm ${
                    i === 0 ? "bg-slate-50" : ""
                  }`}
                >
                  <span className="w-16 shrink-0 text-xs text-slate-400">
                    {txn.time}
                  </span>
                  <span className="hidden w-24 shrink-0 font-mono text-xs text-slate-400 sm:block">
                    {txn.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-semibold text-slate-700">
                      {txn.input.transactionType} · ₹
                      {txn.input.amount.toLocaleString("en-IN")}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {txn.receiver} ·{" "}
                      {txn.input.isNewDevice ? "New device" : "Usual device"}
                    </span>
                  </span>
                  <span className="flex w-28 shrink-0 items-center gap-2">
                    <span className="h-2 w-14 overflow-hidden rounded-full bg-slate-200">
                      <span
                        className={`block h-full rounded-full ${
                          txn.verdict === "Blocked"
                            ? "bg-red-500"
                            : txn.verdict === "Flagged"
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                        }`}
                        style={{
                          width: `${Math.max(txn.probability * 100, 3)}%`,
                        }}
                      />
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {(txn.probability * 100).toFixed(0)}%
                    </span>
                  </span>
                  <span className={badgeClass[txn.verdict]}>
                    {txn.verdict}
                  </span>
                  <span className="hidden w-16 shrink-0 text-right text-xs text-slate-400 md:block">
                    {txn.latencyMs.toFixed(2)} ms
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Alerts feed */}
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-4 py-3">
            <h3 className="text-sm font-bold text-navy">
              Alerts — flagged transactions
            </h3>
            <p className="text-xs text-slate-500">
              Flagged and blocked items, with what drove the flag.
            </p>
          </div>
          <div className="max-h-[480px] overflow-y-auto">
            {alerts.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                No flags yet — suspicious transactions will appear here with
                their score and reason.
              </p>
            ) : (
              alerts.map((txn) => (
                <div
                  key={txn.id}
                  className="border-b border-slate-100 px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      {txn.time} · {txn.id}
                    </span>
                    <span className={badgeClass[txn.verdict]}>
                      {txn.verdict}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-700">
                    {txn.input.transactionType} · ₹
                    {txn.input.amount.toLocaleString("en-IN")} —{" "}
                    {(txn.probability * 100).toFixed(1)}% fraud probability
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Why: {txn.reasons.join("; ")}.
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Flagged vs approved over time */}
      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-bold text-navy">
          Flagged vs approved over time
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Each bar is a window of 10 transactions — green is approved, red is
          flagged or blocked.
        </p>
        {buckets.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            The chart fills in as transactions are processed.
          </p>
        ) : (
          <div>
            <div className="mt-4 flex h-32 items-end gap-1.5">
              {buckets.map((bucket) => {
                const total = bucket.legit + bucket.flagged;
                return (
                  <div
                    key={bucket.startSeq}
                    className="flex h-full flex-1 flex-col justify-end"
                    title={`Txns ${bucket.startSeq}–${bucket.startSeq + total - 1}: ${bucket.legit} approved, ${bucket.flagged} flagged`}
                  >
                    <div
                      className="w-full rounded-t bg-red-400"
                      style={{ height: `${(bucket.flagged / BUCKET_SIZE) * 100}%` }}
                    />
                    <div
                      className="w-full bg-emerald-400"
                      style={{ height: `${(bucket.legit / BUCKET_SIZE) * 100}%` }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex gap-1.5">
              {buckets.map((bucket) => (
                <span
                  key={bucket.startSeq}
                  className="flex-1 text-center text-[10px] text-slate-400"
                >
                  {bucket.startSeq}
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-400" />
                Approved
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-sm bg-red-400" />
                Flagged / blocked
              </span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
