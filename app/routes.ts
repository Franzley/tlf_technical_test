import { type RouteConfig, index } from "@react-router/dev/routes";

export default [index("routes/home.tsx"),
  { path: "/product", file: "routes/product.tsx" },
] satisfies RouteConfig;