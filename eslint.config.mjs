import nextVitals from "eslint-config-next/core-web-vitals"

const config = [
  ...nextVitals,
  {
    rules: {
      // Screens load their data in an effect on mount; this React Compiler rule
      // flags that pattern, and rewriting the loaders brings nothing to users.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
]

export default config
