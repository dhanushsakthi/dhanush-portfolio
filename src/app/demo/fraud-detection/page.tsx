import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import FraudDemoForm from "./FraudDemoForm";
import { FRAUD_MODEL } from "@/data/fraudModel";

export const metadata: Metadata = {
  title: "Banking Fraud Detection Demo — Dhanush S",
  description:
    "Try a machine learning model that scores bank transactions for fraud. A decision tree trained on public sample data, running entirely in your browser.",
};

const metrics = FRAUD_MODEL.metrics;
const confusion = metrics.confusion;

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold text-navy">{value}</p>
    </div>
  );
}

export default function FraudDetectionDemoPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <Link
          href="/#projects"
          className="text-sm font-semibold text-accent hover:underline"
        >
          ← Back to portfolio
        </Link>

        <div className="mt-6">
          <SectionHeading title="Banking Fraud Detection — Live Demo" />
        </div>

        <h1 className="text-3xl font-bold leading-tight text-navy">
          Is this transaction fraud?
        </h1>
        <p className="mt-3 max-w-[720px] text-base leading-relaxed text-slate-600">
          This is the machine learning model from my banking fraud prediction
          project, trained during my internship at Livewire India. Fill in a
          transaction below and the model scores it on the spot — the whole
          check runs in your browser, and nothing you type leaves your device.
        </p>

        {/* Interactive demo */}
        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-navy">Try a transaction</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Change any field, or load one of the two examples, then press
            “Check transaction”.
          </p>
          <div className="mt-5">
            <FraudDemoForm />
          </div>
        </section>

        {/* How it works */}
        <section className="mt-12">
          <h2 className="text-lg font-bold text-navy">How the model works</h2>
          <p className="mt-2 max-w-[720px] text-sm leading-relaxed text-slate-600">
            A decision tree (max depth 5) trained in Python with Pandas and
            Scikit-learn. It looks at seven signals from each transaction —
            the amount, how far the amount is from your usual spend, the
            transaction type, whether the device is new, how many transactions
            you and the receiver made in the last 24 hours, and how long it
            has been since your last transaction — and walks the tree to a
            fraud probability. The trained tree was exported as plain numbers
            and re-implemented in TypeScript, so the demo needs no server.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
            <li className="flex gap-2">
              <span className="text-accent">•</span>Amount and amount vs
              usual spend
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>Transaction type (P2P,
              P2M, Online Shopping, Bill Payment, Salary, ATM Withdrawal)
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>New device, transaction
              counts in the last 24 hours, time since the last transaction
            </li>
          </ul>
        </section>

        {/* Measured results */}
        <section className="mt-12">
          <h2 className="text-lg font-bold text-navy">
            Measured results — held-out test set
          </h2>
          <p className="mt-2 max-w-[720px] text-sm leading-relaxed text-slate-600">
            These numbers come from {metrics.testRows.toLocaleString("en-IN")}{" "}
            transactions the model never saw during training (
            {metrics.testFraud.toLocaleString("en-IN")} of them fraud). The
            model is honest about what it misses: it catches about 83% of
            fraud, and about 1 in 22 transactions it flags turns out to be
            legitimate.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-5">
            <MetricCard label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} />
            <MetricCard label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} />
            <MetricCard label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} />
            <MetricCard label="F1 score" value={`${(metrics.f1 * 100).toFixed(1)}%`} />
            <MetricCard label="ROC-AUC" value={metrics.rocAuc.toFixed(3)} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Confusion matrix on the test set — correctly caught fraud:{" "}
            <strong className="text-slate-700">{confusion.tp}</strong>,
            correctly cleared legitimate:{" "}
            <strong className="text-slate-700">{confusion.tn}</strong>,
            wrongly flagged:{" "}
            <strong className="text-slate-700">{confusion.fp}</strong>,
            fraud missed:{" "}
            <strong className="text-slate-700">{confusion.fn}</strong>.
          </p>
        </section>

        {/* About the data + disclaimer */}
        <section className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-bold text-navy">About the data</h2>
          <p className="mt-2 max-w-[720px] text-sm leading-relaxed text-slate-600">
            Trained on the public synthetic dataset{" "}
            <a
              href="https://huggingface.co/datasets/ColdHearted/fraud_detection"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent hover:underline"
            >
              ColdHearted/fraud_detection
            </a>{" "}
            (Hugging Face) — {FRAUD_MODEL.datasetRows.toLocaleString("en-IN")}{" "}
            synthetic UPI-style bank transactions. No licence is stated on the
            dataset page. Two honest limits: the sample is perfectly balanced
            (50% fraud), while real-world fraud is far rarer (around 0.1%), so
            the percentages above flatter the model; and synthetic patterns do
            not cover every real fraud trick. This is a portfolio demo, not
            production fraud detection — never use it to block real payments.
          </p>
        </section>
      </div>
    </main>
  );
}
