import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("routes/docs-layout.tsx", [
    index("routes/home.tsx"),
    route("docs/button", "routes/docs.button.tsx"),
    route("docs/input", "routes/docs.input.tsx"),
    route("docs/badge", "routes/docs.badge.tsx"),
    route("docs/card", "routes/docs.card.tsx"),
    route("docs/dialog", "routes/docs.dialog.tsx"),
  ]),
] satisfies RouteConfig;
