// TURELAX — ESLint flat config.
//
// eslint-config-next@16 ships NATIVE flat config arrays (Linter.Config[]).
// The previous FlatCompat/eslintrc wrapper crashed while validating the flat
// plugin objects (circular structure in @eslint/eslintrc's error formatter),
// so we consume the shipped flat configs directly — same rules, no wrapper.
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const eslintConfig = [...coreWebVitals, ...typescript];

export default eslintConfig;
