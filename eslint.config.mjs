import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    // React Three Fiber scenes intentionally mutate three.js objects (camera, meshes,
    // materials) inside useFrame — the documented R3F pattern that avoids a React
    // re-render every frame. The React Compiler immutability rule flags this as a false positive.
    files: ["src/components/three/**/*.{ts,tsx}"],
    rules: {
      "react-hooks/immutability": "off",
    },
  },
];

export default eslintConfig;
