import { a as Canvas, m as require_jsx_runtime, r as useGLTF } from "../_libs/@react-three/drei+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TestLight-BZpdnRiU.js
var import_jsx_runtime = require_jsx_runtime();
var test_tree_default = "/assets/test_tree-CuIhkldf.glb";
function TestTree() {
	const { scene } = useGLTF(test_tree_default);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", {
		object: scene.clone(),
		position: [
			2,
			0,
			0
		],
		scale: 2
	});
}
function TestLight() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			width: "100vw",
			height: "100vh",
			background: "#1a1a2e"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			dpr: [1, 1.8],
			gl: {
				antialias: true,
				alpha: true,
				powerPreference: "high-performance"
			},
			camera: {
				position: [
					20,
					24,
					24
				],
				fov: 38,
				near: 1,
				far: 140
			},
			style: {
				width: "100%",
				height: "100%"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
					attach: "fog",
					args: [
						"#F6C9A4",
						44,
						82
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
					"#FFE6C2",
					"#C9B6E0",
					.95
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", {
					color: "#FFD9B8",
					intensity: .28
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						-18,
						15,
						12
					],
					color: "#FFD39A",
					intensity: 1.85
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						16,
						9,
						-14
					],
					color: "#C9B6E8",
					intensity: .32
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					1,
					1,
					1
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: "#FF00FF" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestTree, {})
			]
		})
	});
}
//#endregion
export { TestLight as default };
