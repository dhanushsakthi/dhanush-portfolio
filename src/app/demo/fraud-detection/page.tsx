import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import FraudDemoForm from "./FraudDemoForm";
import LiveMonitor from "./LiveMonitor";
import { FRAUD_MODEL } from "@/data/fraudModel";

export const metadata: Metadata = {
  title: "Real-Time Fraud Detection System — Dhanush S",
  description:
    "A simulated real-time banking fraud detection system: a live transaction stream scored by a machine learning model, with alerts, metrics, and manual review. Runs entirely in your browser.",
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

const PIPELINE_STEPS = [
  {
    step: "1. Ingest",
    text: "Every payment enters the stream the moment it is made — UPI, card, or ATM — and is queued for scoring.",
  },
  {
    step: "2. Feature engineering",
    text: "In milliseconds, the system builds the signals: amount vs usual spend, new device, velocity in the last 24 hours.",
  },
  {
    step: "3. Model scoring",
    text: "The decision tree scores the transaction — the same model running in this demo — and returns a fraud probability.",
  },
  {
    step: "4. Decision",
    text: "Low risk is approved instantly. Medium risk is flagged for review. High risk is blocked before money moves.",
  },
  {
    step: "5. Alert & action",
    text: "Flagged transactions land in an analyst queue with the reasons, and the customer can be notified in real time.",
  },
];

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
          <SectionHeading title="Banking Fraud Detection — Real-Time System" />
        </div>

        <h1 className="text-3xl font-bold leading-tight text-navy">
          Real-time fraud detection, live in your browser
        </h1>
        <p className="mt-3 max-w-[720px] text-base leading-relaxed text-slate-600">
          This is the machine learning model from my banking fraud prediction
          project, trained during my internship at Livewire India — rebuilt
          here the way it works in a real bank: a live stream of transactions
          scored as they arrive, with alerts, metrics, and a manual review
          desk. The stream below is simulated, but every score comes from the
          real model, and the whole system runs in your browser — nothing
          leaves your device.
        </p>

        {/* Real-time monitor */}
        <section className="mt-10">
          <LiveMonitor />
        </section>

        {/* Manual review — the original single-transaction checker */}
        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-navy">
            Manual review — check one transaction
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            The same model, one transaction at a time — the way an analyst
            would re-check a flagged payment. Change any field, or load one of
            the two examples, then press “Check transaction”.
          </p>
          <div className="mt-5">
            <FraudDemoForm />
          </div>
        </section>

        {/* How a real system works */}
        <section className="mt-12">
          <h2 className="text-lg font-bold text-navy">
            How a real fraud system works
          </h2>
          <p className="mt-2 max-w-[720px] text-sm leading-relaxed text-slate-600">
            This demo simulates the same pipeline a bank runs in production —
            the only difference is scale. In production the stream never
            stops, and the model is one part of a larger system.
          </p>
          <ol className="mt-5 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {PIPELINE_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="text-sm font-bold text-navy">{item.step}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          <h3 className="mt-8 text-base font-bold text-navy">
            What production adds that this demo does not
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
            <li className="flex gap-2">
              <span className="text-accent">•</span>Streaming infrastructure
              (such as Kafka) so millions of transactions a day can be scored
              with millisecond latency.
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>Model monitoring and
              drift detection — watching for fraud patterns changing and for
              the model&apos;s accuracy slipping over time.
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>A human review loop:
              analysts confirm or overturn flags, and their decisions feed
              back into the system.
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>Feedback and retraining:
              confirmed fraud cases are added to the training data so the
              model keeps learning new tricks.
            </li>
            <li className="flex gap-2">
              <span className="text-accent">•</span>Audit trails and
              compliance logging, so every blocked payment can be explained.
            </li>
          </ul>
          <p className="mt-3 max-w-[720px] text-sm leading-relaxed text-slate-600">
            This page simulates that pipeline end to end — ingest, features,
            scoring, decision, alert — with synthetic data and a real trained
            model, so you can see how the pieces fit together.
          </p>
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
          <p className="mt-4 max-w-[720px] text-sm leading-relaxed text-slate-600">
            The stream uses three verdicts: below 50% fraud probability the
            transaction is <strong className="text-slate-700">Approved</strong>
            ; 50–90% is{" "}
            <strong className="text-slate-700">Flagged</strong> for review;
            90% and above is{" "}
            <strong className="text-slate-700">Blocked</strong>. The model
            itself only outputs a probability — the tiers are the decision
            policy on top of it. Note the model can also be wrong: it
            occasionally flags a genuine transaction, which is exactly why
            flagged payments go to human review instead of being blocked
            outright.
          </p>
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
            dataset page. The live stream above is simulated: its
            transactions are generated in your browser from the same feature
            distributions, not real bank traffic. Two honest limits: the
            sample is perfectly balanced (50% fraud), while real-world fraud
            is far rarer (around 0.1%), so the percentages above flatter the
            model; and synthetic patterns do not cover every real fraud trick.
            This is a portfolio demo, not production fraud detection — never
            use it to block real payments.
          </p>
        </section>
      </div>
    </main>
  );
}
