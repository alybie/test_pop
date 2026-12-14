import { i as __toESM } from "../_runtime.mjs";
import { a as Canvas, d as TOUCH, f as Vector3, i as Billboard, l as MOUSE, m as require_jsx_runtime, n as OrbitControls, o as useFrame, p as require_react, r as useGLTF, s as useThree, t as RoundedBox, u as MathUtils } from "../_libs/@react-three/drei+[...].mjs";
import { i as robot_default, n as fantome_default, r as felin_default, t as dragon_default } from "./fantome-Dza4Sbth.mjs";
import { E as CircleQuestionMark, T as Clock, b as Heart, d as PawPrint, f as MousePointerClick, g as LocateFixed, r as X, t as ZoomIn, w as Compass, x as Hand } from "../_libs/lucide-react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/VillageScene-CA3zHdbb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Brique générique : construction d'un réseau de waypoints.
* Réutilisable tel quel pour les futurs quartiers (Résidentiel, Verger, Plage).
*/
function ringNodes(radius, count, prefix, phase = 0) {
	return Array.from({ length: count }, (_, index) => {
		const angle = phase + index / count * Math.PI * 2;
		return {
			id: `${prefix}${index}`,
			position: [
				Math.cos(angle) * radius,
				0,
				Math.sin(angle) * radius
			]
		};
	});
}
function createGraph(nodes, links) {
	const graph = {};
	nodes.forEach((node) => {
		graph[node.id] = {
			...node,
			links: []
		};
	});
	links.forEach(([from, to]) => {
		if (!graph[from] || !graph[to]) return;
		if (!graph[from].links.includes(to)) graph[from].links.push(to);
		if (!graph[to].links.includes(from)) graph[to].links.push(from);
	});
	return graph;
}
var inner = ringNodes(4.9, 8, "in");
var outer = ringNodes(9.9, 8, "out");
var extras = [
	{
		id: "hallLeft",
		position: [
			-2.8,
			0,
			-11.4
		]
	},
	{
		id: "hallRight",
		position: [
			2.8,
			0,
			-11.4
		]
	},
	{
		id: "benchEast",
		position: [
			7.4,
			0,
			2.6
		]
	},
	{
		id: "benchWest",
		position: [
			-7.4,
			0,
			2.6
		]
	},
	{
		id: "exitSouth",
		position: [
			0,
			0,
			13.4
		]
	},
	{
		id: "exitWest",
		position: [
			-13.4,
			0,
			1.6
		]
	},
	{
		id: "exitEast",
		position: [
			13.4,
			0,
			1.6
		]
	}
];
var links = [];
for (let i = 0; i < 8; i += 1) {
	links.push([`in${i}`, `in${(i + 1) % 8}`]);
	links.push([`out${i}`, `out${(i + 1) % 8}`]);
	links.push([`in${i}`, `out${i}`]);
}
links.push(["hallLeft", "out6"], ["hallLeft", "out5"], ["hallRight", "out6"], ["hallRight", "out7"], ["benchEast", "out0"], ["benchEast", "out1"], ["benchWest", "out4"], ["benchWest", "out3"], ["exitSouth", "out2"], ["exitWest", "out4"], ["exitEast", "out0"]);
var TOWN_SQUARE_GRAPH = createGraph([
	...inner,
	...outer,
	...extras
], links);
var VillageContext = (0, import_react.createContext)(null);
function VillageProvider({ children }) {
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [townHallOpen, setTownHallOpen] = (0, import_react.useState)(false);
	const [hintOpen, setHintOpen] = (0, import_react.useState)(false);
	const [recenterTick, setRecenterTick] = (0, import_react.useState)(0);
	const recenter = (0, import_react.useCallback)(() => setRecenterTick((tick) => tick + 1), []);
	const value = (0, import_react.useMemo)(() => ({
		selected,
		setSelected,
		townHallOpen,
		setTownHallOpen,
		hintOpen,
		setHintOpen,
		recenter,
		recenterTick
	}), [
		selected,
		townHallOpen,
		hintOpen,
		recenter,
		recenterTick
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VillageContext.Provider, {
		value,
		children
	});
}
function useVillage() {
	const context = (0, import_react.useContext)(VillageContext);
	if (!context) throw new Error("useVillage doit être utilisé dans VillageProvider");
	return context;
}
var CENTER = new Vector3(0, .8, -1.5);
var DIRECTION = new Vector3(.8, 1.05, .8).normalize();
var LIMIT_X = 8;
var LIMIT_Z = 7;
function CameraRig() {
	const controls = (0, import_react.useRef)(null);
	const { camera, size } = useThree();
	const { recenterTick } = useVillage();
	const animating = (0, import_react.useRef)(false);
	const placed = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (placed.current || !size.width || !size.height) return;
		placed.current = true;
		const portrait = size.width / Math.max(size.height, 1) < .85;
		const distance = portrait ? 48 : 36;
		camera.fov = portrait ? 46 : 38;
		camera.updateProjectionMatrix();
		camera.position.copy(CENTER).add(DIRECTION.clone().multiplyScalar(distance));
		camera.lookAt(CENTER);
		if (controls.current) {
			controls.current.target.copy(CENTER);
			controls.current.update();
		}
	}, [camera, size]);
	(0, import_react.useEffect)(() => {
		if (recenterTick > 0) animating.current = true;
	}, [recenterTick]);
	useFrame(() => {
		const orbit = controls.current;
		if (!orbit) return;
		if (animating.current) {
			const offset = camera.position.clone().sub(orbit.target);
			const distance = offset.length();
			const direction = offset.normalize();
			orbit.target.lerp(CENTER, .1);
			camera.position.copy(orbit.target).add(direction.multiplyScalar(distance));
			if (orbit.target.distanceTo(CENTER) < .04) {
				orbit.target.copy(CENTER);
				animating.current = false;
			}
		}
		orbit.target.x = MathUtils.clamp(orbit.target.x, -8, LIMIT_X);
		orbit.target.z = MathUtils.clamp(orbit.target.z, -7, LIMIT_Z);
		orbit.target.y = CENTER.y;
		orbit.update();
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		"data-source-location": "",
		ref: controls,
		makeDefault: true,
		enableRotate: false,
		enableDamping: true,
		dampingFactor: .08,
		panSpeed: .9,
		zoomSpeed: .8,
		minDistance: 18,
		maxDistance: 58,
		screenSpacePanning: false,
		mouseButtons: {
			LEFT: MOUSE.PAN,
			MIDDLE: MOUSE.DOLLY,
			RIGHT: MOUSE.PAN
		},
		touches: {
			ONE: TOUCH.PAN,
			TWO: TOUCH.DOLLY_PAN
		}
	});
}
function SunsetLighting() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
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
			intensity: .28,
			color: "#FFD9B8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-18,
				15,
				12
			],
			intensity: 1.85,
			color: "#FFD39A",
			castShadow: true,
			"shadow-mapSize-width": 1024,
			"shadow-mapSize-height": 1024,
			"shadow-camera-left": -26,
			"shadow-camera-right": 26,
			"shadow-camera-top": 26,
			"shadow-camera-bottom": -26,
			"shadow-camera-near": 1,
			"shadow-camera-far": 90,
			"shadow-bias": -7e-4,
			"shadow-normalBias": .03
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				16,
				9,
				-14
			],
			intensity: .32,
			color: "#C9B6E8"
		})
	] });
}
function dampAngle(current, target, lambda, dt) {
	let diff = target - current;
	while (diff > Math.PI) diff -= Math.PI * 2;
	while (diff < -Math.PI) diff += Math.PI * 2;
	return current + diff * (1 - Math.exp(-lambda * dt));
}
/**
* Brique générique : promenade autonome le long d'un graphe de waypoints.
* Marche douce, rotation progressive, pause cozy entre deux destinations.
*/
function useAutonomousWalk({ graph, startNode, paused = false, speed = 1.15 }) {
	const groupRef = (0, import_react.useRef)(null);
	const motion = (0, import_react.useRef)({
		state: "idle",
		phase: 0
	});
	const current = (0, import_react.useRef)(startNode);
	const previous = (0, import_react.useRef)(null);
	const target = (0, import_react.useRef)(startNode);
	const wait = (0, import_react.useRef)(1.5 + Math.random() * 2.5);
	const placed = (0, import_react.useRef)(false);
	const resume = (0, import_react.useRef)(0);
	useFrame((_, delta) => {
		const group = groupRef.current;
		if (!group) return;
		const dt = Math.min(delta, .05);
		motion.current.phase += dt;
		if (!placed.current) {
			const start = graph[current.current];
			if (start) group.position.set(start.position[0], 0, start.position[2]);
			placed.current = true;
		}
		if (paused) {
			motion.current.state = "idle";
			resume.current = 1.1;
			return;
		}
		if (resume.current > 0) {
			resume.current -= dt;
			return;
		}
		if (motion.current.state === "walk") {
			const destination = graph[target.current];
			if (!destination) {
				motion.current.state = "idle";
				return;
			}
			const dx = destination.position[0] - group.position.x;
			const dz = destination.position[2] - group.position.z;
			const distance = Math.hypot(dx, dz);
			if (distance < .1) {
				current.current = target.current;
				motion.current.state = "idle";
				wait.current = 2.5 + Math.random() * 5;
			} else {
				const nx = dx / distance;
				const nz = dz / distance;
				group.position.x += nx * speed * dt;
				group.position.z += nz * speed * dt;
				group.rotation.y = dampAngle(group.rotation.y, Math.atan2(nx, nz), 6, dt);
			}
			return;
		}
		wait.current -= dt;
		if (wait.current > 0) return;
		const node = graph[current.current];
		const options = node ? node.links.filter((id) => id !== previous.current) : [];
		const pool = options.length ? options : node ? node.links : [];
		if (!pool.length) {
			wait.current = 2;
			return;
		}
		previous.current = current.current;
		target.current = pool[Math.floor(Math.random() * pool.length)];
		motion.current.state = "walk";
	});
	return {
		groupRef,
		motion
	};
}
var ModelBoundary = class extends import_react.Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
};
function GLBModel({ url }) {
	const { scene } = useGLTF(url);
	(0, import_react.useEffect)(() => {
		scene.traverse((node) => {
			if (node.isMesh) {
				node.castShadow = true;
				node.receiveShadow = false;
			}
		});
	}, [scene]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: scene });
}
/**
* Chargeur universel : dès qu'un fichier .glb est déposé dans /models,
* il remplace automatiquement le placeholder, sans changer la logique.
*/
function PopOpGLBLoader({ url, fallback }) {
	const [available, setAvailable] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!url) {
			setAvailable(false);
			return;
		}
		let alive = true;
		setAvailable(null);
		fetch(url, { method: "HEAD" }).then((response) => {
			const type = response.headers.get("content-type") || "";
			if (alive) setAvailable(response.ok && !type.includes("text/html"));
		}).catch(() => {
			if (alive) setAvailable(false);
		});
		return () => {
			alive = false;
		};
	}, [url]);
	if (!available) return fallback;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelBoundary, {
		fallback,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GLBModel, { url })
		})
	});
}
var skin = (color, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
	color,
	roughness: .62,
	metalness: 0,
	...extra
});
function FelinShape() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.42,
				0
			],
			scale: [
				1,
				.95,
				.92
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.3,
				24,
				20
			] }), skin("#C8B4E8")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.38,
				.17
			],
			scale: [
				.62,
				.7,
				.5
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.28,
				20,
				16
			] }), skin("#FFF8E7")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.84,
				.02
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.25,
				24,
				20
			] }), skin("#C8B4E8")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.15 * side,
				1.03,
				0
			],
			rotation: [
				0,
				0,
				-.25 * side
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
				.09,
				.2,
				12
			] }), skin("#C8B4E8")]
		}, `ear${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.78,
				.24
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.1,
				16,
				14
			] }), skin("#FFF8E7")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.09 * side,
				.87,
				.235
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.037,
				12,
				12
			] }), skin("#4B3A63", { roughness: .2 })]
		}, `eye${side}`)),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.155 * side,
				.79,
				.19
			],
			scale: [
				1,
				.55,
				.4
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				12,
				10
			] }), skin("#FAD0D9")]
		}, `blush${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.24,
				.52,
				-.24
			],
			rotation: [
				.4,
				0,
				-.6
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("capsuleGeometry", { args: [
				.055,
				.34,
				6,
				12
			] }), skin("#C8B4E8")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.13 * side,
				.08,
				.1
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.1,
				14,
				12
			] }), skin("#FFF8E7")]
		}, `paw${side}`))
	] });
}
function RobotShape() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				.46,
				.42,
				.36
			],
			radius: .1,
			smoothness: 4,
			position: [
				0,
				.42,
				0
			],
			castShadow: true,
			children: skin("#F5E6D3")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.45,
				.185
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.055, 16] }), skin("#7DE1F4", {
				emissive: "#7DE1F4",
				emissiveIntensity: 1.5,
				roughness: .3
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				.46,
				.38,
				.4
			],
			radius: .12,
			smoothness: 4,
			position: [
				0,
				.85,
				0
			],
			castShadow: true,
			children: skin("#F5E6D3")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				.34,
				.16,
				.05
			],
			radius: .02,
			smoothness: 3,
			position: [
				0,
				.86,
				.185
			],
			children: skin("#3A3F47", { roughness: .35 })
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.075 * side,
				.86,
				.21
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.032,
				12,
				12
			] }), skin("#7DE1F4", {
				emissive: "#7DE1F4",
				emissiveIntensity: 2
			})]
		}, `eye${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.1,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.014,
				.014,
				.16,
				8
			] }), skin("#7A808C")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.2,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.04,
				12,
				12
			] }), skin("#7DE1F4", {
				emissive: "#7DE1F4",
				emissiveIntensity: 2.2
			})]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.28 * side,
				.44,
				0
			],
			rotation: [
				0,
				0,
				.12 * side
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("capsuleGeometry", { args: [
				.055,
				.16,
				5,
				10
			] }), skin("#F5E6D3")]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.3 * side,
				.3,
				.02
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				12,
				10
			] }), skin("#7A808C")]
		})] }, `arm${side}`)),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.11 * side,
				.13,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("capsuleGeometry", { args: [
				.06,
				.1,
				5,
				10
			] }), skin("#7A808C")]
		}, `leg${side}`))
	] });
}
function DragonShape() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.4,
				0
			],
			scale: [
				1,
				.95,
				.95
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.3,
				24,
				20
			] }), skin("#C4A1E2")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.34,
				.15
			],
			scale: [
				.7,
				.8,
				.6
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.26,
				20,
				16
			] }), skin("#FDF3E0")]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.82,
				.02
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.24,
				24,
				20
			] }), skin("#C4A1E2")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.1 * side,
				.99,
				-.02
			],
			rotation: [
				0,
				0,
				-.35 * side
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
				.045,
				.15,
				10
			] }), skin("#F9E4C5")]
		}, `horn${side}`)),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.085 * side,
				.85,
				.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.035,
				12,
				12
			] }), skin("#4B3A63", { roughness: .2 })]
		}, `eye${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.73,
				.235
			],
			scale: [
				1.5,
				.8,
				.5
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				12,
				10
			] }), skin("#6B4D8D")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.33 * side,
				.6,
				-.14
			],
			rotation: [
				.2,
				.9 * side,
				.35 * side
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.26, 3] }), skin("#FDF3E0", { side: 2 })]
		}, `wing${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.28,
				-.32
			],
			rotation: [
				-1.1,
				0,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
				.09,
				.3,
				10
			] }), skin("#C4A1E2")]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.13 * side,
				.08,
				.08
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.1,
				14,
				12
			] }), skin("#F9E4C5")]
		}, `foot${side}`))
	] });
}
function GhostShape() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.52,
				0
			],
			scale: [
				1,
				1.08,
				1
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.3,
				26,
				22
			] }), skin("#F5FFFA", { roughness: .45 })]
		}),
		[
			[
				-.16,
				.26,
				0
			],
			[
				.16,
				.26,
				0
			],
			[
				0,
				.22,
				.13
			]
		].map((position) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position,
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.13,
				16,
				14
			] }), skin("#F5FFFA", { roughness: .45 })]
		}, position.join("-"))),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.3 * side,
				.5,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.075,
				14,
				12
			] }), skin("#F5FFFA", { roughness: .45 })]
		}, `arm${side}`)),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.1 * side,
				.57,
				.255
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.048,
				14,
				12
			] }), skin("#2F4F4F", { roughness: .25 })]
		}, `eye${side}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.45,
				.275
			],
			scale: [
				1.5,
				1,
				.5
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.045,
				12,
				10
			] }), skin("#2F4F4F", { roughness: .25 })]
		}),
		[-1, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.18 * side,
				.5,
				.22
			],
			scale: [
				1,
				.6,
				.35
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.05,
				12,
				10
			] }), skin("#FFB6C1")]
		}, `blush${side}`))
	] });
}
var SHAPES = {
	felin: FelinShape,
	robot: RobotShape,
	dragon: DragonShape,
	fantome: GhostShape
};
/**
* Placeholder doux affiché tant que le GLB officiel de l'espèce n'est pas fourni.
*/
function PopOpPlaceholder({ species }) {
	const Shape = SHAPES[species] || FelinShape;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		scale: 1.3,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shape, {})
	});
}
function SelectionRing({ active }) {
	const ringRef = (0, import_react.useRef)(null);
	const heartRef = (0, import_react.useRef)(null);
	useFrame((state) => {
		const time = state.clock.elapsedTime;
		if (ringRef.current) {
			ringRef.current.visible = active;
			const pulse = 1 + Math.sin(time * 2.4) * .06;
			ringRef.current.scale.setScalar(pulse);
		}
		if (heartRef.current) {
			heartRef.current.visible = active;
			heartRef.current.position.y = 1.4 + Math.sin(time * 2.2) * .06;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.03,
			0
		],
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			ref: ringRef,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
				.5,
				.68,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: "#FFB27A",
				transparent: true,
				opacity: .85,
				side: 2
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.48, 40] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color: "#FFE3BC",
			transparent: true,
			opacity: .4
		})] })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref: heartRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Billboard, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.07,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.085,
					14,
					14
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#FF8DA1" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.07,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.085,
					14,
					14
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#FF8DA1" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-.12,
					0
				],
				rotation: [
					0,
					0,
					Math.PI
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
					.13,
					.2,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#FF8DA1" })]
			})
		] })
	})] });
}
var SPECIES = {
	felin: {
		id: "felin",
		name: "Félin",
		tagline: "Doux rêveur",
		color: "#C8B4E8",
		accent: "#FFF8E7",
		modelUrl: "/models/felin.glb",
		avatar: felin_default,
		description: "Aime les coins de soleil, les siestes près de la fontaine et les caresses derrière l'oreille."
	},
	robot: {
		id: "robot",
		name: "Robot",
		tagline: "Petit bricoleur",
		color: "#F5E6D3",
		accent: "#7DE1F4",
		modelUrl: null,
		avatar: robot_default,
		description: "Répare les lanternes du village et clignote de joie quand la place s'illumine."
	},
	dragon: {
		id: "dragon",
		name: "Dragon",
		tagline: "Cœur de guimauve",
		color: "#C4A1E2",
		accent: "#F9E4C5",
		modelUrl: "/models/dragon.glb",
		avatar: dragon_default,
		description: "Rêve de survoler les toits de chaume mais préfère les siestes au pied de l'Hôtel de Ville."
	},
	fantome: {
		id: "fantome",
		name: "Fantôme",
		tagline: "Farceur timide",
		color: "#F5FFFA",
		accent: "#A8E6E2",
		modelUrl: "/models/fantome.glb",
		avatar: fantome_default,
		description: "Adore faire de petites peurs gentilles, puis s'excuser avec des fleurs des massifs."
	}
};
function PopOpCreature({ resident, graph }) {
	const { selected, setSelected } = useVillage();
	const isSelected = selected?.id === resident.id;
	const { camera } = useThree();
	const innerRef = (0, import_react.useRef)(null);
	const hop = (0, import_react.useRef)(0);
	const wasSelected = (0, import_react.useRef)(false);
	const { groupRef, motion } = useAutonomousWalk({
		graph,
		startNode: resident.startNode,
		paused: isSelected
	});
	(0, import_react.useEffect)(() => {
		if (isSelected && !wasSelected.current) hop.current = 1;
		wasSelected.current = isSelected;
	}, [isSelected]);
	useFrame((_, delta) => {
		const group = groupRef.current;
		const inner = innerRef.current;
		if (!group || !inner) return;
		const dt = Math.min(delta, .05);
		const walking = motion.current.state === "walk";
		const phase = motion.current.phase;
		if (hop.current > 0) hop.current = Math.max(0, hop.current - dt * 2.2);
		const hopArc = hop.current > 0 ? Math.sin((1 - hop.current) * Math.PI) : 0;
		const step = walking ? Math.abs(Math.sin(phase * 8)) * .07 : Math.sin(phase * 1.6) * .022;
		inner.position.y = step + hopArc * .26;
		inner.scale.setScalar(1 + hopArc * .07);
		inner.rotation.z = walking ? Math.sin(phase * 8) * .05 : Math.sin(phase * 1.1) * .015;
		if (isSelected) {
			const facing = Math.atan2(camera.position.x - group.position.x, camera.position.z - group.position.z);
			group.rotation.y = dampAngle(group.rotation.y, facing, 5, dt);
		}
	});
	const handleSelect = (event) => {
		event.stopPropagation();
		setSelected(isSelected ? null : {
			id: resident.id,
			name: resident.name,
			species: resident.species
		});
	};
	const species = SPECIES[resident.species];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: groupRef,
		onClick: handleSelect,
		onPointerOver: () => {
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "auto";
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			ref: innerRef,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopOpGLBLoader, {
				url: species.modelUrl,
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopOpPlaceholder, { species: resident.species })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionRing, { active: isSelected })]
	});
}
var EXITS = [
	{
		key: "south",
		position: [
			0,
			0,
			16.4
		],
		rotation: 0,
		color: "#8DBE6A"
	},
	{
		key: "west",
		position: [
			-16.4,
			0,
			1.6
		],
		rotation: Math.PI / 2,
		color: "#F0B36A"
	},
	{
		key: "east",
		position: [
			16.4,
			0,
			1.6
		],
		rotation: -Math.PI / 2,
		color: "#7FC7D9"
	}
];
function DistrictExits() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: EXITS.map((exit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: exit.position,
		rotation: [
			0,
			exit.rotation,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				3.9,
				.18,
				8
			],
			radius: .08,
			smoothness: 2,
			position: [
				0,
				-.05,
				0
			],
			receiveShadow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E4CFAF",
				roughness: 1
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			position: [
				2.4,
				0,
				2.4
			],
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						.75,
						0
					],
					castShadow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
						.07,
						.08,
						1.5,
						8
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: "#9C7658",
						roughness: 1
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
					args: [
						1.15,
						.44,
						.09
					],
					radius: .035,
					smoothness: 2,
					position: [
						0,
						1.4,
						0
					],
					castShadow: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: exit.color,
						roughness: .7
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						1.62,
						0
					],
					rotation: [
						0,
						0,
						-.5
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
						.16,
						.3,
						3
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: exit.color,
						side: 2
					})]
				})
			]
		})]
	}, exit.key)) });
}
var RIPPLE_COUNT = 3;
function Fountain() {
	const ripples = (0, import_react.useRef)([]);
	const eggRef = (0, import_react.useRef)(null);
	useFrame((state) => {
		const time = state.clock.elapsedTime;
		ripples.current.forEach((mesh, index) => {
			if (!mesh) return;
			const progress = (time * .28 + index / RIPPLE_COUNT) % 1;
			mesh.scale.setScalar(.45 + progress * 1.5);
			mesh.material.opacity = (1 - progress) * .4;
		});
		if (eggRef.current) {
			eggRef.current.position.y = 1.82 + Math.sin(time * 1.3) * .05;
			eggRef.current.rotation.y = time * .25;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.25,
				0
			],
			receiveShadow: true,
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				2.7,
				2.85,
				.5,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E6D2B2",
				roughness: .9
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.52,
				0
			],
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
				2.62,
				.2,
				10,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#DCC7A6",
				roughness: .85
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.5,
				0
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				2.4,
				2.4,
				.12,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#A9DCEA",
				roughness: .15,
				metalness: .1,
				transparent: true,
				opacity: .92
			})]
		}),
		Array.from({ length: RIPPLE_COUNT }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			ref: (node) => {
				ripples.current[index] = node;
			},
			position: [
				0,
				.58,
				0
			],
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
				.85,
				1,
				48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: "#EAF9FF",
				transparent: true,
				opacity: .35
			})]
		}, index)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.95,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.45,
				.6,
				.9,
				24
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E2CDAC",
				roughness: .9
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.42,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.95,
				.8,
				.22,
				32
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E6D2B2",
				roughness: .9
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.53,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.82,
				.82,
				.08,
				32
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#A9DCEA",
				roughness: .15,
				transparent: true,
				opacity: .9
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: eggRef,
			position: [
				0,
				1.82,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				scale: [
					1,
					1.25,
					1
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.3,
					28,
					24
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#FFF3D2",
					emissive: "#FFE0A8",
					emissiveIntensity: .85,
					roughness: .4
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
				intensity: 5,
				distance: 8,
				decay: 2,
				color: "#FFE0A8"
			})]
		})
	] });
}
var cream = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
	color: "#F8E7CD",
	roughness: .85
});
var trim = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
	color: "#C97A55",
	roughness: .8
});
function TownHall({ onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			0,
			-15
		],
		onClick: (event) => {
			event.stopPropagation();
			onSelect();
		},
		onPointerOver: () => {
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "auto";
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					9.8,
					.5,
					6.6
				],
				radius: .16,
				smoothness: 3,
				position: [
					0,
					.25,
					.7
				],
				receiveShadow: true,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#E7D3B6",
					roughness: .9
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					5.2,
					.34,
					1.1
				],
				radius: .08,
				smoothness: 2,
				position: [
					0,
					.17,
					4.35
				],
				receiveShadow: true,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#EFDDC2",
					roughness: .9
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					5.8,
					.18,
					.8
				],
				radius: .06,
				smoothness: 2,
				position: [
					0,
					.09,
					5.1
				],
				receiveShadow: true,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#EAD7BA",
					roughness: .9
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					7.2,
					3.8,
					4.6
				],
				radius: .2,
				smoothness: 4,
				position: [
					0,
					2.4,
					.6
				],
				castShadow: true,
				receiveShadow: true,
				children: cream
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					5.5,
					.6
				],
				rotation: [
					0,
					Math.PI / 8,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
					5.05,
					2.4,
					8
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#D98B62",
					roughness: .95
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					4.35,
					.6
				],
				rotation: [
					0,
					Math.PI / 8,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					5.1,
					5.15,
					.22,
					8
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#C97A55",
					roughness: .9
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					1.95,
					2.6,
					1.95
				],
				radius: .14,
				smoothness: 4,
				position: [
					0,
					5.95,
					.6
				],
				castShadow: true,
				children: cream
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					7.5,
					.6
				],
				rotation: [
					0,
					Math.PI / 4,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
					1.6,
					1.1,
					4
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#D98B62",
					roughness: .95
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					6.15,
					1.6
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.62,
					.62,
					.12,
					32
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#FFF7E6",
					roughness: .6
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					6.15,
					1.63
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
					.62,
					.07,
					8,
					32
				] }), trim]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					6.28,
					1.67
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.06,
					.34,
					.04
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: "#8A5A3B" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.11,
					6.15,
					1.67
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.24,
					.055,
					.04
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: "#8A5A3B" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					1.8,
					2.4,
					.3
				],
				radius: .1,
				smoothness: 3,
				position: [
					0,
					1.7,
					2.85
				],
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#A9603F",
					roughness: .8
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					2.9,
					2.85
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.9,
					.9,
					.3,
					24,
					1,
					false,
					0,
					Math.PI
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#A9603F",
					roughness: .8
				})]
			}),
			[-1.95, 1.95].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				position: [
					x,
					2.65,
					2.88
				],
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
						args: [
							1,
							1.4,
							.14
						],
						radius: .05,
						smoothness: 3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							color: "#FFCE8A",
							emissive: "#FFB870",
							emissiveIntensity: 1.1,
							roughness: .5
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						position: [
							0,
							0,
							.05
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
							.05,
							1.3,
							.06
						] }), trim]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						position: [
							0,
							0,
							.05
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
							.92,
							.05,
							.06
						] }), trim]
					})
				]
			}, x)),
			[-3.15, 3.15].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					2.1,
					2.85
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.2,
					.22,
					3.2,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#FBF0DC",
					roughness: .7
				})]
			}, x)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					4.6,
					.22,
					1.3
				],
				radius: .1,
				smoothness: 3,
				position: [
					0,
					4.2,
					3.15
				],
				castShadow: true,
				children: trim
			}),
			[-3.9, 3.9].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				position: [
					x,
					.5,
					3.9
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						.7,
						0
					],
					castShadow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
						.05,
						.06,
						1.4,
						8
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: "#8A6E5A",
						roughness: 1
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						1.48,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
						.17,
						16,
						16
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: "#FFD9A0",
						emissive: "#FFB870",
						emissiveIntensity: 2.2
					})]
				})]
			}, x)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					8.5,
					.6
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.025,
					.025,
					1.1,
					6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: "#8A6E5A" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.28,
					8.85,
					.6
				],
				rotation: [
					0,
					0,
					-Math.PI / 2
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.24, 3] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#E68C5E",
					side: 2
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
				position: [
					0,
					2.6,
					4.6
				],
				intensity: 9,
				distance: 11,
				decay: 2,
				color: "#FFC48A"
			})
		]
	});
}
var BENCHES = [
	[6.6, 6.6],
	[-6.6, 6.6],
	[6.6, -6.6],
	[-6.6, -6.6]
];
var LAMP_ANGLES = [
	30,
	150,
	210,
	330
];
var LAMP_RADIUS = 11.6;
var BED_ANGLES = [
	45,
	135,
	225,
	315
];
var BED_RADIUS = 11.1;
var FLOWERS = [
	[
		-.42,
		.2,
		"#FF8DA1"
	],
	[
		.05,
		.42,
		"#FFD36E"
	],
	[
		.42,
		.12,
		"#FF8DA1"
	],
	[
		.28,
		-.34,
		"#FFD36E"
	],
	[
		-.18,
		-.38,
		"#FF8DA1"
	],
	[
		-.48,
		-.16,
		"#FFD36E"
	],
	[
		0,
		-.02,
		"#FFA8C4"
	]
];
function Bench({ position, rotation }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			position[0],
			0,
			position[1]
		],
		rotation: [
			0,
			rotation,
			0
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					2,
					.16,
					.62
				],
				radius: .07,
				smoothness: 3,
				position: [
					0,
					.44,
					0
				],
				castShadow: true,
				receiveShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#C98A5E",
					roughness: .8
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					2,
					.52,
					.14
				],
				radius: .06,
				smoothness: 3,
				position: [
					0,
					.7,
					-.26
				],
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#C98A5E",
					roughness: .8
				})
			}),
			[-.78, .78].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					.21,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.11,
					.42,
					.52
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#8B6A55",
					roughness: 1
				})]
			}, x))
		]
	});
}
function Lamp({ position }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					1.15,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.07,
					.11,
					2.3,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#8A6E5A",
					roughness: 1
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					2.3,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.19,
					18,
					18
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#FFD9A0",
					emissive: "#FFB870",
					emissiveIntensity: 2.4
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					2.48,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("coneGeometry", { args: [
					.23,
					.2,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#8A6E5A",
					roughness: 1
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
				position: [
					0,
					2.3,
					0
				],
				intensity: 4,
				distance: 7,
				decay: 2,
				color: "#FFC48A"
			})
		]
	});
}
function FlowerBed({ position }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.09,
				0
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.86,
				.96,
				.18,
				20
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#C9A88A",
				roughness: 1
			})]
		}), FLOWERS.map(([x, z, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			position: [
				x,
				0,
				z
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.24,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.16,
					12,
					10
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#8DBE6A",
					roughness: 1
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.36,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.1,
					12,
					10
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color,
					roughness: .7
				})]
			})]
		}, `${x}-${z}`))]
	});
}
var TREES = [
	{
		angle: 12,
		radius: 20.5,
		scale: 1.1
	},
	{
		angle: 78,
		radius: 22,
		scale: .9
	},
	{
		angle: 118,
		radius: 20,
		scale: 1.05
	},
	{
		angle: 168,
		radius: 22.5,
		scale: .95
	},
	{
		angle: 198,
		radius: 20.5,
		scale: 1.15
	},
	{
		angle: 262,
		radius: 21.5,
		scale: .9
	},
	{
		angle: 292,
		radius: 20,
		scale: 1
	},
	{
		angle: 348,
		radius: 22,
		scale: 1.1
	}
];
function Tree({ angle, radius, scale }) {
	const rad = angle * Math.PI / 180;
	const x = Math.cos(rad) * radius;
	const z = Math.sin(rad) * radius;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			0,
			z
		],
		scale,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.9,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.16,
					.22,
					1.8,
					10
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#9C7658",
					roughness: 1
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					2.1,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					1.05,
					18,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#8DBE6A",
					roughness: .95
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.5,
					2.6,
					.25
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.72,
					16,
					14
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#9CCB77",
					roughness: .95
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-.45,
					2.55,
					-.2
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.66,
					16,
					14
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#7FB25F",
					roughness: .95
				})]
			})
		]
	});
}
function TownSquareProps() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		TREES.map((tree) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tree, { ...tree }, tree.angle)),
		BENCHES.map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bench, {
			position: [x, z],
			rotation: Math.atan2(-x, -z)
		}, `${x}-${z}`)),
		LAMP_ANGLES.map((angle) => {
			const rad = angle * Math.PI / 180;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lamp, { position: [
				Math.cos(rad) * LAMP_RADIUS,
				0,
				Math.sin(rad) * LAMP_RADIUS
			] }, angle);
		}),
		BED_ANGLES.map((angle) => {
			const rad = angle * Math.PI / 180;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowerBed, { position: [
				Math.cos(rad) * BED_RADIUS,
				0,
				Math.sin(rad) * BED_RADIUS
			] }, angle);
		})
	] });
}
function TownSquareDistrict({ onSelectTownHall }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			receiveShadow: true,
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				-.05,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [32, 64] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#A9CE87",
				roughness: 1
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			receiveShadow: true,
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				-.04,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
				13.2,
				19.5,
				64
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#B8D899",
				roughness: 1
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			receiveShadow: true,
			position: [
				0,
				-.16,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				13.1,
				13.35,
				.32,
				64
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E8D4B4",
				roughness: .95
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			receiveShadow: true,
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				.012,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
				8.3,
				8.75,
				64
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#DCC5A2",
				roughness: 1
			})]
		}),
		[5.6, 10.9].map((radius) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			receiveShadow: true,
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				.012,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
				radius,
				radius + .24,
				64
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#E1CBAA",
				roughness: 1
			})]
		}, radius)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				0,
				.055,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
				13.05,
				.13,
				8,
				64
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: "#D9C3A0",
				roughness: .9
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fountain, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownHall, { onSelect: onSelectTownHall }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownSquareProps, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DistrictExits, {})
	] });
}
function CreatureCard({ creature }) {
	const { setSelected } = useVillage();
	const species = SPECIES[creature.species];
	if (!species) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto absolute inset-x-3 bottom-3 mx-auto max-w-sm rounded-[1.75rem] border border-white/70 bg-[#FFF8EC]/95 p-4 shadow-[0_26px_60px_-26px_rgba(120,70,40,0.8)] backdrop-blur sm:bottom-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white bg-[#FFF1DC]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: species.avatar,
						alt: species.name,
						className: "h-full w-full object-cover mix-blend-multiply"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl leading-none text-[#7B4F32]",
								children: creature.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5B4032]",
								style: { backgroundColor: species.accent },
								children: species.name
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B58A6A]",
							children: [species.tagline, " · te regarde"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-[13px] leading-snug text-[#8B6A55]",
							children: species.description
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSelected(null),
					"aria-label": "Fermer la fiche",
					className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#B58A6A] transition hover:bg-[#F6E7D2]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => toast(`${creature.name} ronronne de bonheur ✨`),
				className: "flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E68C5E] px-3 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_20px_-12px_rgba(200,110,70,0.9)] transition active:scale-[0.98] hover:bg-[#DD7F50]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-4 w-4" }), "Un câlin"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSelected(null),
				className: "rounded-full border border-[#EAD7BA] px-4 py-2.5 text-[13px] font-semibold text-[#8B6A55] transition hover:bg-[#F6E7D2]",
				children: "Continuer la balade"
			})]
		})]
	});
}
var STATS = [
	{
		label: "Habitants",
		value: "4"
	},
	{
		label: "Quartiers",
		value: "3"
	},
	{
		label: "Bonheur",
		value: "98%"
	}
];
var DISTRICTS = [
	{
		name: "Résidentiel",
		path: "Chemin du Sud",
		color: "#8DBE6A"
	},
	{
		name: "Verger",
		path: "Chemin de l'Ouest",
		color: "#F0B36A"
	},
	{
		name: "Plage",
		path: "Chemin de l'Est",
		color: "#7FC7D9"
	}
];
function TownHallModal() {
	const { setTownHallOpen } = useVillage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-auto fixed inset-0 z-20 flex items-end justify-center bg-[#5B3B2A]/35 p-3 backdrop-blur-sm sm:items-center",
		onClick: () => setTownHallOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-white/70 bg-[#FFF8EC] shadow-[0_30px_80px_-30px_rgba(80,45,25,0.8)]",
			onClick: (event) => event.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-36 w-full bg-gradient-to-br from-[#F6E7D2] to-[#E8D4B4]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#FFF8EC] via-[#FFF8EC]/10 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTownHallOpen(false),
					"aria-label": "Fermer",
					className: "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#8B5E3C] shadow-sm backdrop-blur transition hover:bg-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 pb-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl leading-none text-[#7B4F32]",
						children: "Hôtel de Ville"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), "Place Centrale · heure dorée"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[13.5px] leading-relaxed text-[#8B6A55]",
						children: "C'est le cœur du village : on y sonne les cloches du coucher de soleil, on y prépare les fêtes de saison et les Pop'op viennent s'y raconter leur journée."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-3 gap-2",
						children: STATS.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-[#F0E0C8] bg-white/70 px-2 py-2.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg leading-none text-[#7B4F32]",
								children: stat.value
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#B58A6A]",
								children: stat.label
							})]
						}, stat.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]",
						children: "Les chemins du village"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1.5",
						children: DISTRICTS.map((district) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2.5 rounded-2xl bg-[#FBF0DE] px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2.5 w-2.5 shrink-0 rounded-full",
									style: { backgroundColor: district.color }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1 text-[13px] font-semibold text-[#7B4F32]",
									children: district.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#B58A6A]",
									children: district.path
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#B58A6A]",
									children: "Bientôt"
								})
							]
						}, district.name))
					})
				]
			})]
		})
	});
}
var BUTTON = "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-[#8B5E3C] shadow-[0_12px_26px_-14px_rgba(120,70,40,0.85)] backdrop-blur transition active:scale-95 hover:bg-white";
function VillageHUD() {
	const { selected, recenter, hintOpen, setHintOpen, townHallOpen } = useVillage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-[2.1rem] leading-none tracking-tight text-primary drop-shadow-[0_3px_0_var(--card)] sm:text-4xl",
						children: "Pop'op"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#7B4F32]/85",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PawPrint, { className: "h-3 w-3" }), "Place Centrale"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: recenter,
						"aria-label": "Recentrer sur l'Hôtel de Ville",
						className: BUTTON,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setHintOpen(!hintOpen),
						"aria-label": "Aide et commandes",
						className: BUTTON,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5" })
					})]
				})]
			}),
			hintOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto absolute bottom-24 left-1/2 w-[min(92%,22rem)] -translate-x-1/2 rounded-[1.5rem] border border-white/70 bg-[#FFF8EC]/95 p-4 shadow-[0_24px_50px_-24px_rgba(120,70,40,0.7)] backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-heading text-sm font-extrabold text-[#7B4F32]",
						children: "Comment explorer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setHintOpen(false),
						"aria-label": "Fermer l'aide",
						className: "flex h-7 w-7 items-center justify-center rounded-full text-[#B58A6A] hover:bg-[#F6E7D2]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2.5 space-y-2 text-[13px] leading-snug text-[#8B6A55]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" }), "Glisse ton doigt pour te promener sur la place."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" }), "Pince avec deux doigts pour zoomer."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointerClick, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" }), "Touche un Pop'op pour lui dire bonjour."]
						})
					]
				})]
			}),
			!selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-0 bottom-4 flex justify-center px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-full border border-white/60 bg-white/60 px-4 py-2 text-[11px] font-semibold text-[#7B4F32]/85 shadow-sm backdrop-blur",
					children: "Glisse pour explorer · Pince pour zoomer"
				})
			}),
			!selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-4 right-4 hidden h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/50 text-[#8B5E3C]/80 backdrop-blur sm:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-5 w-5" })
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreatureCard, { creature: selected }),
			townHallOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownHallModal, {})
		]
	});
}
var RESIDENTS = [
	{
		id: "mimi",
		name: "Mimi",
		species: "felin",
		startNode: "in1"
	},
	{
		id: "bolt",
		name: "Bolt",
		species: "robot",
		startNode: "out3"
	},
	{
		id: "coco",
		name: "Coco",
		species: "dragon",
		startNode: "in5"
	},
	{
		id: "boo",
		name: "Boo",
		species: "fantome",
		startNode: "out7"
	}
];
function DiagLogger() {
	const { gl, scene } = useThree();
	(0, import_react.useEffect)(() => {
		const names = {
			0: "NoToneMapping",
			1: "LinearToneMapping",
			2: "ReinhardToneMapping",
			3: "CineonToneMapping",
			4: "ACESFilmicToneMapping",
			5: "AgXToneMapping",
			6: "NeutralToneMapping"
		};
		console.log("=== DIAG RENDERER ===");
		console.log("toneMapping:", gl.toneMapping, names[gl.toneMapping]);
		console.log("toneMappingExposure:", gl.toneMappingExposure);
		console.log("outputColorSpace:", gl.outputColorSpace);
		console.log("contextAttrs:", gl.getContext().getContextAttributes());
		console.log("render calls:", gl.info.render.calls, "frames:", gl.info.render.frame);
		console.log("=== DIAG LIGHTS ===");
		scene.traverse((o) => {
			if (o.isLight) console.log(o.type, "intensity=" + o.intensity, "color=" + (o.color ? o.color.getHexString() : "n/a"), "visible=" + o.visible, "pos=" + (o.position ? o.position.toArray().join(",") : "n/a"), "parent=" + (o.parent ? o.parent.type + (o.parent.name ? ":" + o.parent.name : "") : "null"));
		});
		console.log("=== DIAG CUBES ===");
		scene.traverse((o) => {
			if (o.isMesh && o.geometry && o.geometry.type === "BoxGeometry" && o.material && o.material.color && o.material.color.getHexString() === "ff00ff") console.log("cube", o.position.toArray().join(","), "material=" + o.material.type, "color=" + o.material.color.getHexString(), "roughness=" + (o.material.roughness ?? "n/a"), "metalness=" + (o.material.metalness ?? "n/a"));
		});
	}, [gl, scene]);
	return null;
}
function Stage() {
	const { setTownHallOpen } = useVillage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SunsetLighting, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiagLogger, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownSquareDistrict, { onSelectTownHall: () => setTownHallOpen(true) }),
		RESIDENTS.map((resident) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopOpCreature, {
			resident,
			graph: TOWN_SQUARE_GRAPH
		}, resident.id))
	] });
}
function VillageStage() {
	const { setSelected } = useVillage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "village-sky relative h-[100dvh] w-full overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 village-grain opacity-20" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Canvas, {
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
				onPointerMissed: () => setSelected(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VillageHUD, {})
		]
	});
}
function VillageScene() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VillageProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VillageStage, {}) });
}
//#endregion
export { VillageScene as default };
