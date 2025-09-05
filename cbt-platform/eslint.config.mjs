import next from 'eslint-config-next';

/** @type {import('eslint').Linter.FlatConfig[]} */
const eslintConfig = [
  next,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
