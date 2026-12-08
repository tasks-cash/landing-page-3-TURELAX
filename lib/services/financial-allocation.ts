/**
 * SANA Digital — centralized project revenue allocation engine.
 *
 * THE single source of truth for the SANA 10% / Team 90% compensation rule.
 * No frontend component or API route may re-implement these formulas.
 *
 * Business rule: project amount 100% → SANA share 10% (platform commission,
 * labelled "SANA Share — 10%") + team allocation 90% split among the
 * responsible team members (configurable per project, always totaling 100%
 * of the team allocation; over-allocation is rejected).
 *
 * Accounting distinctions (never conflated):
 *   Order Value / Recognized Revenue / Collected Revenue / Outstanding /
 *   SANA Earned Share / SANA Collected Share / Team Earned Allocation /
 *   Team Collected Allocation / Team Payable / Team Paid / Net Business Profit.
 * The 10% SANA commission is NOT automatically net profit.
 *
 * Money uses integer cents internally (decimal-safe) and the largest-remainder
 * method so member splits sum exactly to the team allocation.
 */

/** SANA platform commission rate on eligible project amounts. */
export const SANA_SHARE_RATE = 0.1;
/** Remainder allocated to the delivering team. */
export const TEAM_SHARE_RATE = 0.9;

/* ---------------------- Decimal-safe money helpers ---------------------- */

/** Convert a decimal amount to integer cents (half-up at the cent). */
export function toCents(amount: number): number {
  const n = Number(amount);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100);
}

/** Convert integer cents back to a decimal amount. */
export function fromCents(cents: number): number {
  return Math.round(cents) / 100;
}

/** Round a decimal amount to 2 places (display / storage boundary). */
export function round2(amount: number): number {
  return fromCents(toCents(amount));
}

/* --------------------------------- Types -------------------------------- */

/**
 * A team member's configured share of the team allocation (0–100 percent).
 * Stored with `effectiveFrom` so historical financial records are never
 * silently rewritten when assignments change.
 */
export type TeamSplit = {
  memberId: string;
  name?: string;
  /** Percent of the 90% team allocation (NOT of the order amount). */
  percent: number;
  effectiveFrom?: string | Date;
};

export type PayoutRecord = {
  memberId: string;
  amount: number;
  status?: "pending" | "approved" | "paid";
  /** Simulated payouts never count as real money moved. */
  simulated?: boolean;
};

export type AllocationInput = {
  /** Agreed total price of the project (Order Value). */
  orderAmount: number;
  /** Sum of completed, verified, non-simulated payment amounts. */
  collectedAmount?: number;
  /** Sum of completed refund amounts. */
  refundedAmount?: number;
  /** False when the order is not eligible (e.g. cancelled, zero revenue). */
  eligible?: boolean;
  /** Per-member team splits. Must total 100 (±0.01). */
  splits: TeamSplit[];
  /** Recorded team payouts (pending / approved / paid). */
  payouts?: PayoutRecord[];
  /** Operating expenses deducted in the net profit view. */
  operatingExpenses?: number;
};

export type MemberAllocation = {
  memberId: string;
  name: string;
  percent: number;
  /** Share of the team earned allocation (90% of recognized revenue). */
  earnedAmount: number;
  /** Share of the team collected allocation (90% of collected revenue). */
  collectedAmount: number;
  /** Verified paid payouts (simulated payouts excluded). */
  paidAmount: number;
  /** Earned compensation not yet paid. */
  payableAmount: number;
};

export type AllocationResult = {
  orderAmount: number;
  recognizedRevenue: number;
  collectedRevenue: number;
  outstandingAmount: number;
  refunds: number;
  sanaEarnedShare: number;
  sanaCollectedShare: number;
  teamEarnedAllocation: number;
  teamCollectedAllocation: number;
  teamPaidTotal: number;
  teamPayableTotal: number;
  members: MemberAllocation[];
  operatingExpenses: number;
  /** Recognized revenue − team earned allocation − expenses. */
  netBusinessProfit: number;
  /** Display label required by the business rules. */
  sanaShareLabel: "SANA Share — 10%";
  valid: boolean;
  problems: string[];
};

/* ---------------------------- Split validation --------------------------- */

/**
 * Validate team splits: each > 0 and ≤ 100, no duplicates, and the total
 * must be exactly 100% of the team allocation (±0.01). Over-allocation
 * (total > 100) is always rejected.
 */
export function validateSplits(splits: TeamSplit[]): { valid: boolean; problems: string[] } {
  const problems: string[] = [];
  if (!Array.isArray(splits) || splits.length === 0) {
    problems.push("At least one team split is required.");
    return { valid: false, problems };
  }
  const seen = new Set<string>();
  let total = 0;
  for (const s of splits) {
    if (!s.memberId) problems.push("Every split must reference a team member.");
    if (seen.has(s.memberId)) problems.push(`Duplicate split for member ${s.memberId}.`);
    seen.add(s.memberId);
    const p = Number(s.percent);
    if (!Number.isFinite(p) || p <= 0 || p > 100) {
      problems.push(`Invalid split percent for ${s.name || s.memberId}: ${s.percent}.`);
    }
    total += Number.isFinite(p) ? p : 0;
  }
  if (total > 100.01) problems.push(`Over-allocation: splits total ${round2(total)}% (max 100%).`);
  else if (Math.abs(total - 100) > 0.01)
    problems.push(`Splits must total 100% of the team allocation (currently ${round2(total)}%).`);
  return { valid: problems.length === 0, problems };
}

/**
 * Largest-remainder allocation of `totalCents` across percentage weights —
 * parts always sum exactly to `totalCents` (no lost or invented cents).
 */
export function splitCentsByPercent(
  totalCents: number,
  weights: Array<{ key: string; percent: number }>
): Map<string, number> {
  const result = new Map<string, number>();
  if (weights.length === 0) return result;
  const totalPercent = weights.reduce((s, w) => s + (Number(w.percent) || 0), 0);
  if (totalPercent <= 0) return result;

  const exact = weights.map((w) => ({
    key: w.key,
    raw: (totalCents * (Number(w.percent) || 0)) / totalPercent,
  }));
  const floors = exact.map((e) => ({
    key: e.key,
    value: Math.floor(e.raw),
    frac: e.raw - Math.floor(e.raw),
  }));
  let remainder = totalCents - floors.reduce((s, f) => s + f.value, 0);
  floors.sort((a, b) => b.frac - a.frac);
  for (const f of floors) {
    if (remainder <= 0) break;
    f.value += 1;
    remainder -= 1;
  }
  for (const f of floors) result.set(f.key, f.value);
  return result;
}

/* ------------------------------ Core engine ------------------------------ */

/**
 * Compute the full allocation for one project/order. This is the ONLY
 * permitted implementation of the 10/90 rule.
 */
export function computeAllocation(input: AllocationInput): AllocationResult {
  const problems: string[] = [];
  const eligible = input.eligible !== false;

  const orderCents = Math.max(0, toCents(input.orderAmount));
  const refunds = round2(Math.max(0, Number(input.refundedAmount) || 0));
  const collectedRaw = Math.max(0, toCents(input.collectedAmount ?? 0));
  // Collected revenue is net of refunds and never negative.
  const collectedCents = Math.max(0, collectedRaw - toCents(refunds));
  const orderAmount = fromCents(orderCents);

  // Recognized revenue: eligible orders only.
  const recognizedCents = eligible ? orderCents : 0;

  const splitCheck = validateSplits(input.splits ?? []);
  problems.push(...splitCheck.problems);

  // SANA / team shares (cents — exact, no float drift).
  const sanaEarnedCents = Math.round(recognizedCents * SANA_SHARE_RATE);
  const teamEarnedCents = recognizedCents - sanaEarnedCents;
  const sanaCollectedCents = Math.round(collectedCents * SANA_SHARE_RATE);
  const teamCollectedCents = collectedCents - sanaCollectedCents;

  // Per-member allocation of the team portions (exact cent sums).
  const weights = (input.splits ?? []).map((s) => ({
    key: s.memberId,
    percent: Number(s.percent) || 0,
    name: s.name,
  }));
  const earnedByMember = splitCentsByPercent(teamEarnedCents, weights);
  const collectedByMember = splitCentsByPercent(teamCollectedCents, weights);

  // Payouts — simulated payouts never count as real money moved.
  const paidByMember = new Map<string, number>();
  for (const p of input.payouts ?? []) {
    if (p.status !== "paid" || p.simulated) continue;
    const cents = toCents(Math.max(0, Number(p.amount) || 0));
    paidByMember.set(p.memberId, (paidByMember.get(p.memberId) ?? 0) + cents);
  }

  const members: MemberAllocation[] = weights.map((w) => {
    const earned = fromCents(earnedByMember.get(w.key) ?? 0);
    const collected = fromCents(collectedByMember.get(w.key) ?? 0);
    const paid = fromCents(Math.min(paidByMember.get(w.key) ?? 0, collectedByMember.get(w.key) ?? 0));
    return {
      memberId: w.key,
      name: w.name || w.key,
      percent: w.percent,
      earnedAmount: earned,
      collectedAmount: collected,
      paidAmount: paid,
      // Payable = earned compensation not yet paid (never negative).
      payableAmount: round2(Math.max(0, earned - paid)),
    };
  });

  const teamPaidTotal = fromCents(members.reduce((s, m) => s + toCents(m.paidAmount), 0));
  const teamPayableTotal = fromCents(members.reduce((s, m) => s + toCents(m.payableAmount), 0));
  const operatingExpenses = round2(Math.max(0, Number(input.operatingExpenses) || 0));

  // Net business profit: recognized revenue − team compensation − expenses.
  // The SANA 10% commission is a share, not automatically net profit.
  const netBusinessProfit = round2(
    fromCents(recognizedCents) - fromCents(teamEarnedCents) - operatingExpenses
  );

  return {
    orderAmount,
    recognizedRevenue: fromCents(recognizedCents),
    collectedRevenue: fromCents(collectedCents),
    outstandingAmount: round2(Math.max(0, orderAmount - fromCents(collectedCents))),
    refunds,
    sanaEarnedShare: fromCents(sanaEarnedCents),
    sanaCollectedShare: fromCents(sanaCollectedCents),
    teamEarnedAllocation: fromCents(teamEarnedCents),
    teamCollectedAllocation: fromCents(teamCollectedCents),
    teamPaidTotal,
    teamPayableTotal,
    members,
    operatingExpenses,
    netBusinessProfit,
    sanaShareLabel: "SANA Share — 10%",
    valid: splitCheck.valid,
    problems,
  };
}

/* --------------------------- Portfolio aggregation ----------------------- */

export type AllocationSummary = {
  orderValue: number;
  recognizedRevenue: number;
  collectedRevenue: number;
  outstandingAmount: number;
  refunds: number;
  sanaEarnedShare: number;
  sanaCollectedShare: number;
  teamEarnedAllocation: number;
  teamCollectedAllocation: number;
  teamPayableTotal: number;
  teamPaidTotal: number;
  operatingExpenses: number;
  netBusinessProfit: number;
  orders: number;
};

export function emptyAllocationSummary(): AllocationSummary {
  return {
    orderValue: 0, recognizedRevenue: 0, collectedRevenue: 0, outstandingAmount: 0,
    refunds: 0, sanaEarnedShare: 0, sanaCollectedShare: 0, teamEarnedAllocation: 0,
    teamCollectedAllocation: 0, teamPayableTotal: 0, teamPaidTotal: 0,
    operatingExpenses: 0, netBusinessProfit: 0, orders: 0,
  };
}

/** Aggregate per-order allocation results into a portfolio summary. */
export function summarizeAllocations(results: AllocationResult[]): AllocationSummary {
  const sum = emptyAllocationSummary();
  for (const r of results) {
    sum.orderValue = round2(sum.orderValue + r.orderAmount);
    sum.recognizedRevenue = round2(sum.recognizedRevenue + r.recognizedRevenue);
    sum.collectedRevenue = round2(sum.collectedRevenue + r.collectedRevenue);
    sum.outstandingAmount = round2(sum.outstandingAmount + r.outstandingAmount);
    sum.refunds = round2(sum.refunds + r.refunds);
    sum.sanaEarnedShare = round2(sum.sanaEarnedShare + r.sanaEarnedShare);
    sum.sanaCollectedShare = round2(sum.sanaCollectedShare + r.sanaCollectedShare);
    sum.teamEarnedAllocation = round2(sum.teamEarnedAllocation + r.teamEarnedAllocation);
    sum.teamCollectedAllocation = round2(sum.teamCollectedAllocation + r.teamCollectedAllocation);
    sum.teamPayableTotal = round2(sum.teamPayableTotal + r.teamPayableTotal);
    sum.teamPaidTotal = round2(sum.teamPaidTotal + r.teamPaidTotal);
    sum.operatingExpenses = round2(sum.operatingExpenses + r.operatingExpenses);
    sum.netBusinessProfit = round2(sum.netBusinessProfit + r.netBusinessProfit);
    sum.orders += 1;
  }
  return sum;
}