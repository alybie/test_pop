import { i as __toESM } from "../_runtime.mjs";
import { m as require_jsx_runtime, p as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { t as LoadingScreen } from "./LoadingScreen-CArtwcS7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/village-original-DJmAU-Oj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VillageScene = (0, import_react.lazy)(() => import("./VillageScene-CSds9Eum.mjs"));
function VillagePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, { message: "Chargement du village…" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VillageScene, {})
	});
}
//#endregion
export { VillagePage as component };
