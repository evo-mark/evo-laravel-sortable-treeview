import { a as e, f as t, l as n, n as r, o as i, s as a } from "./helpers-CkDhYxG_.js";
import { isRef as o } from "vue";
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createPlugin/devtools.mjs
var s = "v0-plugins";
function c() {
	let e = globalThis.location?.origin ?? "";
	return /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/.test(e) ? `${e}/vzero.svg` : "https://0.vuetifyjs.com/vzero.svg";
}
var l = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap();
function d(e, t) {
	let n = l.get(e);
	if (n) {
		n.records = t, n.api.sendInspectorTree(s), n.api.sendInspectorState(s);
		return;
	}
	let r = u.get(e);
	if (r) {
		r.then(() => d(e, t));
		return;
	}
	let i = f(e, t);
	u.set(e, i), i.finally(() => u.delete(e));
}
async function f(e, t) {
	let n;
	try {
		n = await import("./v0-CED5tSyY.js");
	} catch {
		return;
	}
	!l.has(e) && n.setupDevtoolsPlugin && n.setupDevtoolsPlugin({
		id: "dev.vuetify.v0",
		label: "Vuetify0",
		packageName: "@vuetify/v0",
		homepage: "https://0.vuetifyjs.com",
		logo: c(),
		app: e
	}, (n) => {
		let r = {
			api: n,
			records: t
		};
		l.set(e, r), n.addInspector({
			id: s,
			label: "v0",
			icon: "widgets"
		}), n.on.getInspectorTree((n) => {
			n.inspectorId === s && (n.rootNodes = [...(l.get(e)?.records ?? t).values()].filter((e) => e.devtools).map((e) => ({
				id: e.namespace,
				label: e.namespace
			})));
		}), n.on.getInspectorState((n) => {
			if (n.inspectorId !== s) return;
			let r = (l.get(e)?.records ?? t).get(n.nodeId);
			r?.devtools && (n.state = { plugin: [{
				key: "namespace",
				value: r.namespace
			}, {
				key: "context",
				value: p(r)
			}] });
		});
	});
}
function p(e) {
	let t = g(e.context);
	if (!e.inspect) return t;
	try {
		let i = g(e.inspect(e.context));
		return !/* @__PURE__ */ n(i) || /* @__PURE__ */ r(i) || !/* @__PURE__ */ n(t) || /* @__PURE__ */ r(t) ? i : {
			...t,
			...i
		};
	} catch {
		return t;
	}
}
function m(e) {
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || /* @__PURE__ */ i(t);
}
function h(e) {
	let t = e.constructor?.name;
	if (t && t !== "Object" && t !== "Array") return t;
}
function g(i, s = 0) {
	if (s > 4) return i;
	if (o(i)) return g(i.value, s + 1);
	if (/* @__PURE__ */ e(i) || !/* @__PURE__ */ n(i)) return i;
	if (i instanceof Date) return i.toISOString();
	if (!/* @__PURE__ */ t(globalThis.Element) && i instanceof Element) return i.constructor.name;
	if (i instanceof Map) return Object.fromEntries([...i].map(([e, t]) => [String(e), g(t, s + 1)]));
	if (i instanceof Set) return [...i].map((e) => g(e, s + 1));
	if (/* @__PURE__ */ r(i)) return i.map((e) => g(e, s + 1));
	let c = {}, l = /* @__PURE__ */ new Set();
	for (let t of Object.keys(i)) {
		l.add(t);
		let n = i[t];
		/* @__PURE__ */ e(n) || /* @__PURE__ */ a(n) || (c[t] = g(n, s + 1));
	}
	let u = Object.getPrototypeOf(i);
	for (; u && u !== Object.prototype;) {
		for (let t of Object.getOwnPropertyNames(u)) {
			if (t === "constructor" || l.has(t)) continue;
			let n = Object.getOwnPropertyDescriptor(u, t);
			if (n?.get) {
				l.add(t);
				try {
					let r = n.get.call(i);
					if (/* @__PURE__ */ e(r) || /* @__PURE__ */ a(r)) continue;
					c[t] = g(r, s + 1);
				} catch {}
			}
		}
		u = Object.getPrototypeOf(u);
	}
	let d = h(i);
	return !m(i) && d ? Object.keys(c).length === 0 ? d : {
		type: d,
		...c
	} : c;
}
export { d as sync };
