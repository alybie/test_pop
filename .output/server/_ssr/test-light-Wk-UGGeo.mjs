import { i as __toESM } from "../_runtime.mjs";
import { m as require_jsx_runtime, p as require_react } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/test-light-Wk-UGGeo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TestLight = (0, import_react.lazy)(() => import("./TestLight-BZpdnRiU.mjs"));
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
	fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Chargement…" }),
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestLight, {})
});
//#endregion
export { SplitComponent as component };
