/**
 * Optional simulation metadata — set only by seed scripts on generated
 * demonstration records so simulated data stays explicitly identifiable
 * and separable from real production records.
 */
export const simFields = {
  dataOrigin: { type: String, default: "production", index: true },
  simulationBatchId: { type: String, index: true },
  createdBySeed: { type: Boolean, default: false },
};

/** Same as `simFields` plus the `isSimulated` marker for models that lack it. */
export const simFieldsWithFlag = {
  ...simFields,
  isSimulated: { type: Boolean, default: false, index: true },
};