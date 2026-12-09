import { m as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LoadingScreen-CArtwcS7.js
var import_jsx_runtime = require_jsx_runtime();
var accueil_pop_default = "/assets/accueil_pop-DTouuyAf.png";
function LoadingScreen({ message = "Chargement…" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: accueil_pop_default,
			alt: "",
			className: "absolute inset-0 h-full w-full object-cover opacity-30"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex flex-col items-center gap-3 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-extrabold text-primary drop-shadow-[0_3px_0_var(--card)]",
				children: "Pop'Op"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-sans text-sm text-muted-foreground",
				children: message
			})]
		})]
	});
}
//#endregion
export { accueil_pop_default as n, LoadingScreen as t };
