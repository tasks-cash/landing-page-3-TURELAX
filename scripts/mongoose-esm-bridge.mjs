/**
 * ESM bridge for the CommonJS `mongoose` package.
 *
 * Node's ESM linker cannot see all named exports of mongoose's CJS build
 * (`models` in particular), which breaks plain `import { models } from
 * "mongoose"` when the TypeScript model files are loaded outside Next.js.
 * This bridge re-exports the very same mongoose instance with the named
 * exports the model files use — the schema definitions themselves are never
 * duplicated or altered.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const mongoose = require("mongoose");

export default mongoose;
export const Schema = mongoose.Schema;
export const models = mongoose.models;
export const model = mongoose.model;
export const InferSchemaType = mongoose.InferSchemaType;