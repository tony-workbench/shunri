// Mistakes only, no style rules: npx eslint@9.39.1 .
const browser = [
  "AbortController", "Audio", "Blob", "CSS", "CustomEvent", "Element", "Event", "FormData", "HTMLElement", "Intl", "Node", "Storage",
  "URL", "URLSearchParams", "cancelAnimationFrame", "clearInterval", "clearTimeout", "confirm", "console", "crypto",
  "document", "fetch", "getComputedStyle", "history", "innerWidth", "localStorage", "location", "matchMedia", "navigator",
  "performance", "requestAnimationFrame", "sessionStorage", "setInterval", "setTimeout", "structuredClone", "window",
];
const node = ["AbortSignal", "Buffer", "Headers", "Request", "Response", "TextDecoder", "TextEncoder", "process", "setImmediate"];
const readonly = (names) => Object.fromEntries(names.map((name) => [name, "readonly"]));

export default [
  { ignores: [".local-data/**", ".context/**"] },
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: { ecmaVersion: 2025, sourceType: "module", globals: readonly([...browser, ...node]) },
    rules: {
      eqeqeq: ["error", "smart"],
      "no-cond-assign": "error",
      "no-dupe-keys": "error",
      "no-eval": "error",
      "no-fallthrough": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-unsafe-finally": "error",
      "no-unused-vars": ["error", { ignoreRestSiblings: true, argsIgnorePattern: "^_" }],
      "no-var": "error",
      "prefer-const": ["error", { destructuring: "all", ignoreReadBeforeAssign: true }],
    },
  },
];
