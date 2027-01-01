import { fileURLToPath } from "node:url";

const deepBrownPlugin = fileURLToPath(new URL("./scripts/postcss-deep-brown.cjs", import.meta.url));
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    [deepBrownPlugin]: {},
  },
};

export default config;
