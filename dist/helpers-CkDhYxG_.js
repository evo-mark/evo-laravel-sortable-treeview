import "vue";
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/utilities/helpers.mjs
/* #__NO_SIDE_EFFECTS__ */
function e(e) {
	return typeof e == "function";
}
/* #__NO_SIDE_EFFECTS__ */
function t(e) {
	return typeof e == "string";
}
/* #__NO_SIDE_EFFECTS__ */
function n(e) {
	return typeof e == "number";
}
/* #__NO_SIDE_EFFECTS__ */
function r(e) {
	return typeof e == "boolean";
}
/* #__NO_SIDE_EFFECTS__ */
function i(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
/* #__NO_SIDE_EFFECTS__ */
function a(e) {
	return Array.isArray(e);
}
/* #__NO_SIDE_EFFECTS__ */
function o(e) {
	return typeof Element < "u" && e instanceof Element;
}
/* #__NO_SIDE_EFFECTS__ */
function s(e) {
	return e === null;
}
/* #__NO_SIDE_EFFECTS__ */
function c(e) {
	return e == null;
}
/* #__NO_SIDE_EFFECTS__ */
function l(e) {
	return e === void 0;
}
/* #__NO_SIDE_EFFECTS__ */
function u(e) {
	return typeof e == "symbol";
}
/* #__NO_SIDE_EFFECTS__ */
function d(e) {
	return /* @__PURE__ */ n(e) && Number.isNaN(e);
}
var f = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
/* #__NO_SIDE_EFFECTS__ */
function p(e, t = 0) {
	return Array.from({ length: e }, (e, n) => t + n);
}
/* #__NO_SIDE_EFFECTS__ */
function m(e, n = 0) {
	if (!/* @__PURE__ */ t(e)) return n;
	let r = Number.parseFloat(e);
	return /* @__PURE__ */ d(r) ? n : r;
}
export { e as a, n as c, u as d, l as f, o as i, i as l, p as m, a as n, s as o, m as p, r, c as s, f as t, t as u };
