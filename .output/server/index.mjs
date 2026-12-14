globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"1911b-F3FhKPngBpi8x/aAYOXIjIh6mtU\"",
		"mtime": "2026-12-01T20:38:36.757Z",
		"size": 102683,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-01T01:37:17.000Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/chambre-Dou6zsaJ.jpg": {
		"type": "image/jpeg",
		"etag": "\"7efa5-kRcVA+UUD2StCNAGm6c2vWpJs5o\"",
		"mtime": "2026-12-09T16:19:18.243Z",
		"size": 520101,
		"path": "../public/assets/chambre-Dou6zsaJ.jpg"
	},
	"/assets/dist-CfvHictm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97c6-iUr4nvdkj1bUBlXOYHvVJdPxwmQ\"",
		"mtime": "2026-12-09T16:19:18.124Z",
		"size": 38854,
		"path": "../public/assets/dist-CfvHictm.js"
	},
	"/assets/fantome-BmZPLh0b.png": {
		"type": "image/png",
		"etag": "\"739ad-NamVgKXcokUw8nBWhcdqqHc38/s\"",
		"mtime": "2026-12-09T16:19:18.275Z",
		"size": 473517,
		"path": "../public/assets/fantome-BmZPLh0b.png"
	},
	"/assets/jsx-runtime-CXCudH8Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22c5-fGora6XZT3AEeoV3pg8TOqypOPo\"",
		"mtime": "2026-12-09T16:19:18.132Z",
		"size": 8901,
		"path": "../public/assets/jsx-runtime-CXCudH8Z.js"
	},
	"/assets/LoadingScreen-DDOEKqH6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bf-nAAv1WfGyYRph/aemfiI3PI2Mc4\"",
		"mtime": "2026-12-09T16:19:18.108Z",
		"size": 703,
		"path": "../public/assets/LoadingScreen-DDOEKqH6.js"
	},
	"/assets/popop-engine-B4igiyXZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1799-bEFN7DYSriOyhwbqB9II4+YFjK4\"",
		"mtime": "2026-12-09T16:19:18.132Z",
		"size": 6041,
		"path": "../public/assets/popop-engine-B4igiyXZ.js"
	},
	"/assets/index-CTCB4tcQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"564e8-KISFli/I5FTy08c569GNGA722E8\"",
		"mtime": "2026-12-09T16:19:18.052Z",
		"size": 353512,
		"path": "../public/assets/index-CTCB4tcQ.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-09T16:19:18.140Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/react-dom-C2JdBq2_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f17-jRKCZ6G3X+iYFeQWJnPAjyOi54k\"",
		"mtime": "2026-12-09T16:19:18.140Z",
		"size": 3863,
		"path": "../public/assets/react-dom-C2JdBq2_.js"
	},
	"/assets/accueil_pop-DTouuyAf.png": {
		"type": "image/png",
		"etag": "\"bbf44-clT26aUlxm66rWoCWfk3FNOQoSk\"",
		"mtime": "2026-12-09T16:19:18.243Z",
		"size": 769860,
		"path": "../public/assets/accueil_pop-DTouuyAf.png"
	},
	"/assets/dragon_bath-3RW62YWu.png": {
		"type": "image/png",
		"etag": "\"d55fa-6o5B7+LD34DGehIch5pzgNZcbMo\"",
		"mtime": "2026-12-09T16:19:18.259Z",
		"size": 873978,
		"path": "../public/assets/dragon_bath-3RW62YWu.png"
	},
	"/assets/dragon_sleep-DuPpq9cZ.png": {
		"type": "image/png",
		"etag": "\"f0634-PzZU8MH6BqOgcJ9QjTLwpEamcKs\"",
		"mtime": "2026-12-09T16:19:18.267Z",
		"size": 984628,
		"path": "../public/assets/dragon_sleep-DuPpq9cZ.png"
	},
	"/assets/fantome_bath-3LhrFvcm.png": {
		"type": "image/png",
		"etag": "\"b1b2f-MWfK25cLLFYIXN+To5gzHl4oMbg\"",
		"mtime": "2026-12-09T16:19:18.275Z",
		"size": 727855,
		"path": "../public/assets/fantome_bath-3LhrFvcm.png"
	},
	"/assets/fantome_sleep-4zy7734-.png": {
		"type": "image/png",
		"etag": "\"996c6-ekmOZ80oMFRsOYVZBDWFBBeG9iU\"",
		"mtime": "2026-12-09T16:19:18.283Z",
		"size": 628422,
		"path": "../public/assets/fantome_sleep-4zy7734-.png"
	},
	"/assets/felin-DirDCR90.png": {
		"type": "image/png",
		"etag": "\"e14ac-XBi2WLkTtcN/rKsH/yqJemDMWis\"",
		"mtime": "2026-12-09T16:19:18.291Z",
		"size": 922796,
		"path": "../public/assets/felin-DirDCR90.png"
	},
	"/assets/Gltf-BzsZq7PY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1e8f-bNFRVF2kybwwPvKOHCGPVe6A8f4\"",
		"mtime": "2026-12-09T16:19:18.084Z",
		"size": 990863,
		"path": "../public/assets/Gltf-BzsZq7PY.js"
	},
	"/assets/robot-Dg3N6nBh.png": {
		"type": "image/png",
		"etag": "\"e4302-T1V6bt8obOUKQuroptBSDzMm9R4\"",
		"mtime": "2026-12-09T16:19:18.352Z",
		"size": 934658,
		"path": "../public/assets/robot-Dg3N6nBh.png"
	},
	"/assets/robot_bath-Dh1QpPPF.png": {
		"type": "image/png",
		"etag": "\"99f2d-gF9ER1/CtNVKUndUODq6rBjbkuA\"",
		"mtime": "2026-12-09T16:19:18.368Z",
		"size": 630573,
		"path": "../public/assets/robot_bath-Dh1QpPPF.png"
	},
	"/assets/robot_sleep-SiRpWF90.png": {
		"type": "image/png",
		"etag": "\"c659a-LuLxLcMRNIdyK5S+JuL3MUWKzc4\"",
		"mtime": "2026-12-09T16:19:18.368Z",
		"size": 812442,
		"path": "../public/assets/robot_sleep-SiRpWF90.png"
	},
	"/assets/dragon-D0Nou7tE.png": {
		"type": "image/png",
		"etag": "\"122a79-JjDEfFMxM/AzKeqm1dR4qQqhh/k\"",
		"mtime": "2026-12-09T16:19:18.251Z",
		"size": 1190521,
		"path": "../public/assets/dragon-D0Nou7tE.png"
	},
	"/assets/felin_bath-CGHV3pxD.png": {
		"type": "image/png",
		"etag": "\"10a182-EbMgbh5jwGGZNej4yXYEFsD6i0w\"",
		"mtime": "2026-12-09T16:19:18.337Z",
		"size": 1089922,
		"path": "../public/assets/felin_bath-CGHV3pxD.png"
	},
	"/assets/felin_sleep-Dlw1LGCT.png": {
		"type": "image/png",
		"etag": "\"10a110-/qNQ39ZMUbaPLUIM3AmPG/nQl1A\"",
		"mtime": "2026-12-09T16:19:18.337Z",
		"size": 1089808,
		"path": "../public/assets/felin_sleep-Dlw1LGCT.png"
	},
	"/assets/robot-BRYdhgfV.glb": {
		"type": "model/gltf-binary",
		"etag": "\"163800-crfJ/xW/PFmBC7M6unO2++Dkymk\"",
		"mtime": "2026-12-09T16:19:18.352Z",
		"size": 1456128,
		"path": "../public/assets/robot-BRYdhgfV.glb"
	},
	"/assets/routes-5lN8cIjS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dbf6-zr7taFmJOOmPOdJvOUI0+xXv7rc\"",
		"mtime": "2026-12-09T16:19:18.148Z",
		"size": 56310,
		"path": "../public/assets/routes-5lN8cIjS.js"
	},
	"/assets/styles-DHkC_ZLb.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"17428-javNdF8Rf9aZw9SK53309Ll2HcI\"",
		"mtime": "2026-12-09T16:19:18.368Z",
		"size": 95272,
		"path": "../public/assets/styles-DHkC_ZLb.css"
	},
	"/assets/test-light-CmHxkWqw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"224-ntI4JcnIM1V+XehZh/MEIgo5qVo\"",
		"mtime": "2026-12-09T16:19:18.156Z",
		"size": 548,
		"path": "../public/assets/test-light-CmHxkWqw.js"
	},
	"/assets/TestLight-CqXnpAEY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40b-lBzvgJuNCQZYzS/+vBGRSl8L6Qw\"",
		"mtime": "2026-12-09T16:19:18.108Z",
		"size": 1035,
		"path": "../public/assets/TestLight-CqXnpAEY.js"
	},
	"/assets/village-D6tv7JQs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-X5KnWp245hET18MYg8cpF28Aw7U\"",
		"mtime": "2026-12-09T16:19:18.219Z",
		"size": 707,
		"path": "../public/assets/village-D6tv7JQs.js"
	},
	"/assets/village-original-CfPXPuy2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-rVHneUFI5ss5hnu8p52OlytVCBM\"",
		"mtime": "2026-12-09T16:19:18.227Z",
		"size": 707,
		"path": "../public/assets/village-original-CfPXPuy2.js"
	},
	"/assets/VillageScene-BMqHNHp6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9494-ivke4UWPNrQtFsU3gYh0NF4UTVQ\"",
		"mtime": "2026-12-09T16:19:18.116Z",
		"size": 38036,
		"path": "../public/assets/VillageScene-BMqHNHp6.js"
	},
	"/assets/VillageScene-Ey0cyK4V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f89-YvziBYdPvsKgPZHKk1sEyKrmhLE\"",
		"mtime": "2026-12-09T16:19:18.116Z",
		"size": 36745,
		"path": "../public/assets/VillageScene-Ey0cyK4V.js"
	},
	"/assets/with-selector-BJlfp7ed.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13ff-PU4eo1QBS+DpHjX3Ud6aA9cg1ow\"",
		"mtime": "2026-12-09T16:19:18.227Z",
		"size": 5119,
		"path": "../public/assets/with-selector-BJlfp7ed.js"
	},
	"/assets/x-bGyVMynZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66e-AxNlcNX7Go8xig96skj3vrvRKA4\"",
		"mtime": "2026-12-09T16:19:18.235Z",
		"size": 1646,
		"path": "../public/assets/x-bGyVMynZ.js"
	},
	"/assets/test_tree-CuIhkldf.glb": {
		"type": "model/gltf-binary",
		"etag": "\"10ffc8-EcmKOw7Jo2zizgsQj1G95Xzvf8w\"",
		"mtime": "2026-12-09T16:19:18.384Z",
		"size": 1114056,
		"path": "../public/assets/test_tree-CuIhkldf.glb"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_CWqN9S = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_CWqN9S
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
