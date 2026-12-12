// ============================================================
// Banking fraud detection — trained model parameters.
//
// Dataset: ColdHearted/fraud_detection (Hugging Face)
//   https://huggingface.co/datasets/ColdHearted/fraud_detection
//   File: fraud_dataset_final_features.csv — 19,872 synthetic
//   UPI-style bank transactions (50% labelled fraud).
//   Licence: not stated on the dataset page (the dataset's
//   licence field is empty). Public synthetic data.
// Model: decision tree (max depth 5), trained in Python with
//   scikit-learn (StandardScaler + one-hot transaction type).
//   Held-out test set (3,975 rows): accuracy 0.8961, precision
//   0.9570, recall 0.8294, F1 0.8886, ROC-AUC 0.9575.
//   Inference below is a plain port of that tree — it runs
//   entirely in the browser, with no server and no data sent
//   anywhere. Demo only, not production fraud detection.
// ============================================================

export interface FraudModelNode {
  feature: number;
  threshold: number;
  left: number;
  right: number;
  value: [number, number];
}

export interface NumericFeature {
  name: string;
  mean: number;
  std: number;
}

export interface FraudMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  rocAuc: number;
  confusion: { tp: number; fp: number; tn: number; fn: number };
  testRows: number;
  testFraud: number;
}

export const FRAUD_MODEL = {
  threshold: 0.5,
  numericFeatures: [
    { name: "amount", mean: 4948.033200603888, std: 6983.817702608074 },
    { name: "is_new_device", mean: 0.11310310121406554, std: 0.31671878648073026 },
    { name: "amount_deviation_from_avg", mean: 3675.277956906332, std: 6345.382643861133 },
    { name: "user_transaction_count_24h", mean: 1.0754859407435364, std: 0.27330276186297436 },
    { name: "time_since_last_transaction_user", mean: 19838.11403655801, std: 25821.672078803615 },
    { name: "beneficiary_transaction_count_24h", mean: 1.1528590300056614, std: 0.36643406391666206 },
  ],
  typeCategories: ["ATM Withdrawal", "Bill Payment", "Online Shopping", "P2M", "P2P", "Salary"],
  nodes: [
    { feature: 2, threshold: 0.07840890064835548, left: 1, right: 20, value: [0.4999999999999703, 0.4999999999999827] },
    { feature: 5, threshold: 0.9473490715026855, left: 2, right: 11, value: [0.7838818171953299, 0.21611818280463632] },
    { feature: 4, threshold: -0.7651601433753967, left: 3, right: 6, value: [0.8316995974145894, 0.16830040258539175] },
    { feature: 4, threshold: -0.7651930749416351, left: 4, right: 5, value: [0.23531675547661365, 0.7646832445233873] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.0, 1.0] },
    { feature: 0, threshold: -0.5997283160686493, left: 7, right: 10, value: [0.8440521402216525, 0.15594785977831774] },
    { feature: 0, threshold: -0.6472710967063904, left: 8, right: 9, value: [0.798254814031165, 0.20174518596876606] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.9103302342267625, 0.08966976577322501] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.5372820647406962, 0.4627179352592774] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: 0, threshold: -0.6339295208454132, left: 12, right: 19, value: [0.5144900676774758, 0.4855099323225057] },
    { feature: 2, threshold: -0.6149176359176636, left: 13, right: 16, value: [0.39936462055169053, 0.600635379448292] },
    { feature: 0, threshold: -0.6339946687221527, left: 14, right: 15, value: [0.7509669253837887, 0.2490330746162065] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.0, 1.0] },
    { feature: 2, threshold: -0.583913266658783, left: 17, right: 18, value: [0.12203728868267415, 0.8779627113173242] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.08243564328925461, 0.9175643567107448] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: 4, threshold: -0.7519945204257965, left: 21, right: 22, value: [0.03580742640848049, 0.9641925735915173] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: 2, threshold: 4.0199538469314575, left: 23, right: 28, value: [0.03452701519170647, 0.9654729848082917] },
    { feature: 0, threshold: 0.009554487885907292, left: 24, right: 25, value: [0.03324319877776472, 0.9667568012222334] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: 2, threshold: 0.4817035049200058, left: 26, right: 27, value: [0.032760886946251615, 0.9672391130537468] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.05804019325907841, 0.9419598067409191] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [0.021432929878219556, 0.9785670701217816] },
    { feature: 4, threshold: -0.5628649443387985, left: 29, right: 30, value: [1.0, 0.0] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
    { feature: -2, threshold: -2.0, left: -1, right: -1, value: [1.0, 0.0] },
  ],
  metrics: {
    accuracy: 0.8961,
    precision: 0.957,
    recall: 0.8294,
    f1: 0.8886,
    rocAuc: 0.9575,
    confusion: { tp: 1648, fp: 74, tn: 1914, fn: 339 },
    testRows: 3975,
    testFraud: 1987,
  },
  datasetRows: 19872,
  datasetFraudRate: 0.5,
  trainAccuracy: 0.9038,
} as const;

export type FraudModel = typeof FRAUD_MODEL;

/**
 * Run the exported decision tree on one transaction.
 * `input` uses raw feature values; standardisation and
 * one-hot encoding mirror the Python training pipeline.
 * Returns the model's fraud probability (0–1).
 */
export interface FraudCheckInput {
  amount: number;
  transactionType: string;
  isNewDevice: boolean;
  amountDeviationFromAvg: number;
  userTransactionCount24h: number;
  timeSinceLastTransactionSeconds: number;
  beneficiaryTransactionCount24h: number;
}

export function predictFraudProbability(input: FraudCheckInput): number {
  const features: number[] = [];
  const raw: Record<string, number> = {
    amount: input.amount,
    is_new_device: input.isNewDevice ? 1 : 0,
    amount_deviation_from_avg: input.amountDeviationFromAvg,
    user_transaction_count_24h: input.userTransactionCount24h,
    time_since_last_transaction_user: input.timeSinceLastTransactionSeconds,
    beneficiary_transaction_count_24h: input.beneficiaryTransactionCount24h,
  };
  for (const nf of FRAUD_MODEL.numericFeatures) {
    features.push((raw[nf.name] - nf.mean) / nf.std);
  }
  for (const category of FRAUD_MODEL.typeCategories) {
    features.push(input.transactionType === category ? 1 : 0);
  }
  let node = 0;
  for (;;) {
    const current = FRAUD_MODEL.nodes[node];
    if (current.left === -1) {
      const [notFraud, fraud] = current.value;
      return fraud / (notFraud + fraud);
    }
    node =
      features[current.feature] <= current.threshold
        ? current.left
        : current.right;
  }
}
