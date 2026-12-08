/**
 * Financial allocation engine tests — SANA 10% / Team 90%.
 *
 * Run: node scripts/test-financial-allocation.mjs
 * (Node ≥ 22 strips types from the imported TS module natively.)
 */
import {
  computeAllocation,
  validateSplits,
  splitCentsByPercent,
  toCents,
  fromCents,
  round2,
  summarizeAllocations,
  SANA_SHARE_RATE,
} from "../lib/services/financial-allocation.ts";

let passed = 0;
let failed = 0;
function check(label, cond, detail = "") {
  if (cond) {
    passed++;
    console.log(`  [ok] ${label}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${label}${detail ? ` — ${detail}` : ""}`);
  }
}
const eq = (a, b) => Math.abs(a - b) < 0.005;

console.log("=== Financial allocation engine tests ===\n");

// ---- 1. Canonical splits -------------------------------------------------
console.log("1. Canonical project amounts");
for (const [amount, sana, team] of [[100, 10, 90], [1000, 100, 900], [10000, 1000, 9000]]) {
  const r = computeAllocation({
    orderAmount: amount,
    collectedAmount: amount,
    splits: [{ memberId: "m1", name: "Team", percent: 100 }],
  });
  check(`€${amount}: SANA €${sana}`, eq(r.sanaEarnedShare, sana), `got ${r.sanaEarnedShare}`);
  check(`€${amount}: Team €${team}`, eq(r.teamEarnedAllocation, team), `got ${r.teamEarnedAllocation}`);
  check(`€${amount}: SANA+Team = amount`, eq(r.sanaEarnedShare + r.teamEarnedAllocation, amount));
  check(`€${amount}: collected share matches`, eq(r.sanaCollectedShare, sana) && eq(r.teamCollectedAllocation, team));
  check(`€${amount}: label`, r.sanaShareLabel === "SANA Share — 10%");
}

// ---- 2. Three-member split (50/30/20) ------------------------------------
console.log("\n2. Multiple team members (50/30/20 of €2,000)");
{
  const r = computeAllocation({
    orderAmount: 2000,
    collectedAmount: 2000,
    splits: [
      { memberId: "a", name: "Designer A", percent: 50 },
      { memberId: "b", name: "Developer B", percent: 30 },
      { memberId: "c", name: "PM C", percent: 20 },
    ],
  });
  check("SANA = €200", eq(r.sanaEarnedShare, 200), `got ${r.sanaEarnedShare}`);
  check("Team = €1,800", eq(r.teamEarnedAllocation, 1800), `got ${r.teamEarnedAllocation}`);
  check("Designer A = €900", eq(r.members[0].earnedAmount, 900), `got ${r.members[0].earnedAmount}`);
  check("Developer B = €540", eq(r.members[1].earnedAmount, 540), `got ${r.members[1].earnedAmount}`);
  check("PM C = €360", eq(r.members[2].earnedAmount, 360), `got ${r.members[2].earnedAmount}`);
  const sum = r.members.reduce((s, m) => s + m.earnedAmount, 0);
  check("member sum = team allocation", eq(sum, r.teamEarnedAllocation), `got ${sum}`);
  check("grand total = €2,000", eq(r.sanaEarnedShare + sum, 2000));
}

// ---- 3. Partial payment ---------------------------------------------------
console.log("\n3. Partial payments");
{
  const r = computeAllocation({
    orderAmount: 1000,
    collectedAmount: 400,
    splits: [{ memberId: "m", percent: 100 }],
  });
  check("collected = €400", eq(r.collectedRevenue, 400));
  check("outstanding = €600", eq(r.outstandingAmount, 600), `got ${r.outstandingAmount}`);
  check("SANA earned (10% of recognized) = €100", eq(r.sanaEarnedShare, 100));
  check("SANA collected (10% of collected) = €40", eq(r.sanaCollectedShare, 40), `got ${r.sanaCollectedShare}`);
  check("team collected = €360", eq(r.teamCollectedAllocation, 360));
}

// ---- 4. Cancelled (ineligible) order -------------------------------------
console.log("\n4. Cancelled / ineligible orders");
{
  const r = computeAllocation({
    orderAmount: 5000,
    eligible: false,
    collectedAmount: 0,
    splits: [{ memberId: "m", percent: 100 }],
  });
  check("no recognized revenue", eq(r.recognizedRevenue, 0));
  check("no SANA earned share", eq(r.sanaEarnedShare, 0));
  check("no team allocation", eq(r.teamEarnedAllocation, 0));
  check("valid (single split)", r.valid === true);
}

// ---- 5. Refunds ----------------------------------------------------------
console.log("\n5. Refunds");
{
  const r = computeAllocation({
    orderAmount: 1000,
    collectedAmount: 1000,
    refundedAmount: 300,
    splits: [{ memberId: "m", percent: 100 }],
  });
  check("net collected = €700", eq(r.collectedRevenue, 700), `got ${r.collectedRevenue}`);
  check("SANA collected = €70", eq(r.sanaCollectedShare, 70));
  check("team collected = €630", eq(r.teamCollectedAllocation, 630));
  check("refunds recorded = €300", eq(r.refunds, 300));
  check("outstanding = €300 (order − net collected)", eq(r.outstandingAmount, 300), `got ${r.outstandingAmount}`);
}

// ---- 6. Rounding exactness (largest remainder) ---------------------------
console.log("\n6. Rounding — parts always sum exactly");
{
  const total = toCents(1000) - Math.round(toCents(1000) * SANA_SHARE_RATE);
  const parts = splitCentsByPercent(total, [
    { key: "a", percent: 33.33 },
    { key: "b", percent: 33.33 },
    { key: "c", percent: 33.34 },
  ]);
  const sum = [...parts.values()].reduce((s, v) => s + v, 0);
  check("3-way 33.33/33.33/33.34 sums exactly to team cents", sum === total, `${sum} vs ${total}`);
  const r = computeAllocation({
    orderAmount: 19.99,
    collectedAmount: 19.99,
    splits: [
      { memberId: "x", percent: 33.33 },
      { memberId: "y", percent: 33.33 },
      { memberId: "z", percent: 33.34 },
    ],
  });
  const msum = r.members.reduce((s, m) => s + toCents(m.earnedAmount), 0);
  check("€19.99 odd split: member cents sum = team cents", msum === toCents(r.teamEarnedAllocation), `${msum} vs ${toCents(r.teamEarnedAllocation)}`);
  check("no negative member amounts", r.members.every((m) => m.earnedAmount >= 0));
}

// ---- 7. Split validation / over-allocation -------------------------------
console.log("\n7. Split validation");
check("50/50 valid", validateSplits([{ memberId: "a", percent: 50 }, { memberId: "b", percent: 50 }]).valid);
check("120% rejected", !validateSplits([{ memberId: "a", percent: 70 }, { memberId: "b", percent: 50 }]).valid);
check("90% total rejected (must be 100)", !validateSplits([{ memberId: "a", percent: 90 }]).valid);
check("0% rejected", !validateSplits([{ memberId: "a", percent: 0 }, { memberId: "b", percent: 100 }]).valid);
check("duplicate member rejected", !validateSplits([{ memberId: "a", percent: 50 }, { memberId: "a", percent: 50 }]).valid);
check("empty rejected", !validateSplits([]).valid);

// ---- 8. Payouts — payable / paid / simulated exclusion -------------------
console.log("\n8. Payouts");
{
  const r = computeAllocation({
    orderAmount: 1000,
    collectedAmount: 1000,
    splits: [{ memberId: "m", name: "Dev", percent: 100 }],
    payouts: [
      { memberId: "m", amount: 300, status: "paid" },
      { memberId: "m", amount: 200, status: "paid", simulated: true },
      { memberId: "m", amount: 100, status: "pending" },
    ],
  });
  check("paid = €300 (simulated + pending excluded)", eq(r.teamPaidTotal, 300), `got ${r.teamPaidTotal}`);
  check("payable = earned − paid = €600", eq(r.teamPayableTotal, 600), `got ${r.teamPayableTotal}`);
  check("member payable ≥ 0", r.members[0].payableAmount >= 0);
}

// ---- 9. Net business profit ---------------------------------------------
console.log("\n9. Net business profit");
{
  const r = computeAllocation({
    orderAmount: 1000,
    collectedAmount: 1000,
    splits: [{ memberId: "m", percent: 100 }],
    operatingExpenses: 50,
  });
  check("net profit = €50 (NOT the €100 commission)", eq(r.netBusinessProfit, 50), `got ${r.netBusinessProfit}`);
  check("SANA share labelled separately", r.sanaShareLabel === "SANA Share — 10%" && eq(r.sanaEarnedShare, 100));
}

// ---- 10. Aggregation + decimal helpers ----------------------------------
console.log("\n10. Aggregation & decimal safety");
{
  const rs = [
    computeAllocation({ orderAmount: 100, splits: [{ memberId: "m", percent: 100 }] }),
    computeAllocation({ orderAmount: 1000, splits: [{ memberId: "m", percent: 100 }] }),
    computeAllocation({ orderAmount: 10000, splits: [{ memberId: "m", percent: 100 }] }),
  ];
  const sum = summarizeAllocations(rs);
  check("order value = €11,100", eq(sum.orderValue, 11100), `got ${sum.orderValue}`);
  check("SANA earned = €1,110", eq(sum.sanaEarnedShare, 1110), `got ${sum.sanaEarnedShare}`);
  check("team earned = €9,990", eq(sum.teamEarnedAllocation, 9990), `got ${sum.teamEarnedAllocation}`);
  check("orders counted = 3", sum.orders === 3);
  check("toCents/fromCents round-trip", fromCents(toCents(12.345)) === 12.35);
  check("float drift safe: 0.1+0.2 style sum", eq(round2(0.1 + 0.2), 0.3));
}

// ---- 11. Duplicate / over payment prevention -----------------------------
console.log("\n11. Duplicate payment records");
{
  const r = computeAllocation({
    orderAmount: 500,
    collectedAmount: 500,
    splits: [{ memberId: "m", percent: 100 }],
    payouts: [
      { memberId: "m", amount: 100, status: "paid" },
      { memberId: "m", amount: 100, status: "paid" },
    ],
  });
  check("two paid payouts counted twice = €200", eq(r.teamPaidTotal, 200), `got ${r.teamPaidTotal}`);
  check("payable floors at 0", r.teamPayableTotal >= 0);
  const over = computeAllocation({
    orderAmount: 100,
    collectedAmount: 100,
    splits: [{ memberId: "m", percent: 100 }],
    payouts: [{ memberId: "m", amount: 9999, status: "paid" }],
  });
  check("over-payment clamped to collected (no negative)", over.members[0].paidAmount <= over.members[0].collectedAmount);
}

console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
process.exit(failed ? 1 : 0);