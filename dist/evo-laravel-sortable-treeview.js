import { Fragment as e, Text as t, Transition as n, TransitionGroup as r, capitalize as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, effectScope as m, getCurrentInstance as h, h as g, hasInjectionContext as _, inject as v, isRef as y, mergeModels as b, mergeProps as x, nextTick as S, normalizeClass as C, normalizeStyle as w, onBeforeUnmount as T, onMounted as E, onScopeDispose as ee, onUnmounted as te, onUpdated as ne, openBlock as D, provide as re, reactive as ie, ref as ae, renderList as oe, renderSlot as se, resolveDynamicComponent as ce, shallowReadonly as O, shallowRef as k, toDisplayString as le, toRaw as ue, toRef as A, toRefs as de, toValue as fe, unref as j, useId as pe, useModel as me, warn as he, watch as ge, watchEffect as _e, withCtx as ve, withDirectives as ye } from "vue";
import { a as be, c as xe, d as Se, f as Ce, i as we, l as Te, m as Ee, o as De, p as Oe, r as ke, s as Ae, t as je, u as M } from "./helpers-CkDhYxG_.js";
import { refAutoReset as Me, syncRef as Ne, watchPausable as Pe } from "@vueuse/core";
import Fe from "axios";
import { cloneDeep as Ie, debounce as Le, isEqual as Re, merge as ze, pick as Be } from "es-toolkit";
import { ForwardSlots as Ve } from "@evomark/vue-forward-slots";
import { router as He, usePage as Ue } from "@inertiajs/vue3";
// resources/components/keys.js
var We = Symbol.for("sortable-treeview"), Ge = Object.defineProperty, Ke = Object.getOwnPropertySymbols, qe = Object.prototype.hasOwnProperty, Je = Object.prototype.propertyIsEnumerable, Ye = (e, t, n) => t in e ? Ge(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Xe = (e, t) => {
	for (var n in t ||= {}) qe.call(t, n) && Ye(e, n, t[n]);
	if (Ke) for (var n of Ke(t)) Je.call(t, n) && Ye(e, n, t[n]);
	return e;
}, Ze = (e, t) => {
	var n = {};
	for (var r in e) qe.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && Ke) for (var r of Ke(e)) t.indexOf(r) < 0 && Je.call(e, r) && (n[r] = e[r]);
	return n;
}, Qe = "[vue-draggable-plus]: ";
function $e(e) {
	console.warn(Qe + e);
}
function et(e) {
	console.error(Qe + e);
}
function tt(e, t, n) {
	return n >= 0 && n < e.length && e.splice(n, 0, e.splice(t, 1)[0]), e;
}
function nt(e) {
	return e.replace(/-(\w)/g, (e, t) => t ? t.toUpperCase() : "");
}
function rt(e) {
	return Object.keys(e).reduce((t, n) => (e[n] !== void 0 && (t[nt(n)] = e[n]), t), {});
}
function it(e, t) {
	return Array.isArray(e) && e.splice(t, 1), e;
}
function at(e, t, n) {
	return Array.isArray(e) && e.splice(t, 0, n), e;
}
function ot(e) {
	return e === void 0;
}
function st(e) {
	return typeof e == "string";
}
function ct(e, t, n) {
	let r = e.children[n];
	e.insertBefore(t, r);
}
function lt(e) {
	e.parentNode && e.parentNode.removeChild(e);
}
function ut(e, t = document) {
	let n = null;
	return n = typeof t?.querySelector == "function" ? (t?.querySelector)?.call(t, e) : document.querySelector(e), n || $e(`Element not found: ${e}`), n;
}
function dt(e, t, n = null) {
	return function(...r) {
		return e.apply(n, r), t.apply(n, r);
	};
}
function ft(e, t) {
	let n = Xe({}, e);
	return Object.keys(t).forEach((r) => {
		n[r] ? n[r] = dt(e[r], t[r]) : n[r] = t[r];
	}), n;
}
function pt(e) {
	return e instanceof HTMLElement;
}
function mt(e, t) {
	Object.keys(e).forEach((n) => {
		t(n, e[n]);
	});
}
function ht(e) {
	return e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97);
}
var gt = Object.assign;
function _t(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function vt(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _t(Object(n), !0).forEach(function(t) {
			bt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _t(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function yt(e) {
	"@babel/helpers - typeof";
	return yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, yt(e);
}
function bt(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xt() {
	return xt = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, xt.apply(this, arguments);
}
function St(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
	return n;
}
function Ct(e, t) {
	if (e == null) return {};
	var n = St(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
var wt = "1.15.2";
function Tt(e) {
	if (typeof window < "u" && window.navigator) return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Et = Tt(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Dt = Tt(/Edge/i), Ot = Tt(/firefox/i), kt = Tt(/safari/i) && !Tt(/chrome/i) && !Tt(/android/i), At = Tt(/iP(ad|od|hone)/i), jt = Tt(/chrome/i) && Tt(/android/i), Mt = {
	capture: !1,
	passive: !1
};
function N(e, t, n) {
	e.addEventListener(t, n, !Et && Mt);
}
function P(e, t, n) {
	e.removeEventListener(t, n, !Et && Mt);
}
function Nt(e, t) {
	if (t) {
		if (t[0] === ">" && (t = t.substring(1)), e) try {
			if (e.matches) return e.matches(t);
			if (e.msMatchesSelector) return e.msMatchesSelector(t);
			if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t);
		} catch {
			return !1;
		}
		return !1;
	}
}
function Pt(e) {
	return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function Ft(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && Nt(e, t) : Nt(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = Pt(e));
	}
	return null;
}
var It = /\s+/g;
function F(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(It, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(It, " "));
}
function I(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function Lt(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = I(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function Rt(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function zt() {
	return document.scrollingElement || document.documentElement;
}
function L(e, t, n, r, i) {
	if (e.getBoundingClientRect || e === window) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== zt() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (o = 0, s = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !Et)) do
			if (i && i.getBoundingClientRect && (I(i, "transform") !== "none" || n && I(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(I(i, "border-top-width")), s -= f.left + parseInt(I(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = Lt(i || e), m = p && p.a, h = p && p.d;
			p && (o /= h, s /= m, d /= m, u /= h, c = o + u, l = s + d);
		}
		return {
			top: o,
			left: s,
			bottom: c,
			right: l,
			width: d,
			height: u
		};
	}
}
function Bt(e, t, n) {
	for (var r = Kt(e, !0), i = L(e)[t]; r;) {
		var a = L(r)[n], o = void 0;
		if (o = i >= a, !o) return r;
		if (r === zt()) break;
		r = Kt(r, !1);
	}
	return !1;
}
function Vt(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== Y.ghost && (r || o[a] !== Y.dragged) && Ft(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function Ht(e, t) {
	for (var n = e.lastElementChild; n && (n === Y.ghost || I(n, "display") === "none" || t && !Nt(n, t));) n = n.previousElementSibling;
	return n || null;
}
function Ut(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== Y.clone && (!t || Nt(e, t)) && n++;
	return n;
}
function Wt(e) {
	var t = 0, n = 0, r = zt();
	if (e) do {
		var i = Lt(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function Gt(e, t) {
	for (var n in e) if (e.hasOwnProperty(n)) {
		for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
	}
	return -1;
}
function Kt(e, t) {
	if (!e || !e.getBoundingClientRect) return zt();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = I(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return zt();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return zt();
}
function qt(e, t) {
	if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	return e;
}
function Jt(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
var Yt;
function Xt(e, t) {
	return function() {
		if (!Yt) {
			var n = arguments, r = this;
			n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), Yt = setTimeout(function() {
				Yt = void 0;
			}, t);
		}
	};
}
function Zt() {
	clearTimeout(Yt), Yt = void 0;
}
function Qt(e, t, n) {
	e.scrollLeft += t, e.scrollTop += n;
}
function $t(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
function en(e, t, n) {
	var r = {};
	return Array.from(e.children).forEach(function(i) {
		if (Ft(i, t.draggable, e, !1) && !i.animated && i !== n) {
			var a = L(i);
			r.left = Math.min(r.left ?? 1 / 0, a.left), r.top = Math.min(r.top ?? 1 / 0, a.top), r.right = Math.max(r.right ?? -1 / 0, a.right), r.bottom = Math.max(r.bottom ?? -1 / 0, a.bottom);
		}
	}), r.width = r.right - r.left, r.height = r.bottom - r.top, r.x = r.left, r.y = r.top, r;
}
var R = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function tn() {
	var e = [], t;
	return {
		captureAnimationState: function() {
			e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
				if (I(t, "display") !== "none" && t !== Y.ghost) {
					e.push({
						target: t,
						rect: L(t)
					});
					var n = vt({}, e[e.length - 1].rect);
					if (t.thisAnimationDuration) {
						var r = Lt(t, !0);
						r && (n.top -= r.f, n.left -= r.e);
					}
					t.fromRect = n;
				}
			});
		},
		addAnimationState: function(t) {
			e.push(t);
		},
		removeAnimationState: function(t) {
			e.splice(Gt(e, { target: t }), 1);
		},
		animateAll: function(n) {
			var r = this;
			if (!this.options.animation) clearTimeout(t), typeof n == "function" && n();
			else {
				var i = !1, a = 0;
				e.forEach(function(e) {
					var t = 0, n = e.target, o = n.fromRect, s = L(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = Lt(n, !0);
					d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && Jt(c, s) && !Jt(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = rn(u, c, l, r.options)), Jt(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
						n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
					}, t), n.thisAnimationDuration = t);
				}), clearTimeout(t), i ? t = setTimeout(function() {
					typeof n == "function" && n();
				}, a) : typeof n == "function" && n(), e = [];
			}
		},
		animate: function(e, t, n, r) {
			if (r) {
				I(e, "transition", ""), I(e, "transform", "");
				var i = Lt(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
				e.animatingX = !!s, e.animatingY = !!c, I(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = nn(e), I(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), I(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
					I(e, "transition", ""), I(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
				}, r);
			}
		}
	};
}
function nn(e) {
	return e.offsetWidth;
}
function rn(e, t, n, r) {
	return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
}
var an = [], on = { initializeByDefault: !0 }, sn = {
	mount: function(e) {
		for (var t in on) on.hasOwnProperty(t) && !(t in e) && (e[t] = on[t]);
		an.forEach(function(t) {
			if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
		}), an.push(e);
	},
	pluginEvent: function(e, t, n) {
		var r = this;
		this.eventCanceled = !1, n.cancel = function() {
			r.eventCanceled = !0;
		};
		var i = e + "Global";
		an.forEach(function(r) {
			t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](vt({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](vt({ sortable: t }, n)));
		});
	},
	initializePlugins: function(e, t, n, r) {
		for (var i in an.forEach(function(r) {
			var i = r.pluginName;
			if (e.options[i] || r.initializeByDefault) {
				var a = new r(e, t, e.options);
				a.sortable = e, a.options = e.options, e[i] = a, xt(n, a.defaults);
			}
		}), e.options) if (e.options.hasOwnProperty(i)) {
			var a = this.modifyOption(e, i, e.options[i]);
			a !== void 0 && (e.options[i] = a);
		}
	},
	getEventProperties: function(e, t) {
		var n = {};
		return an.forEach(function(r) {
			typeof r.eventProperties == "function" && xt(n, r.eventProperties.call(t[r.pluginName], e));
		}), n;
	},
	modifyOption: function(e, t, n) {
		var r;
		return an.forEach(function(i) {
			e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
		}), r;
	}
};
function cn(e) {
	var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
	if (t ||= n && n[R], t) {
		var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
		window.CustomEvent && !Et && !Dt ? h = new CustomEvent(r, {
			bubbles: !0,
			cancelable: !0
		}) : (h = document.createEvent("Event"), h.initEvent(r, !0, !0)), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
		var v = vt(vt({}, m), sn.getEventProperties(r, t));
		for (var y in v) h[y] = v[y];
		n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
	}
}
var ln = ["evt"], z = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = Ct(n, ln);
	sn.pluginEvent.bind(Y)(e, t, vt({
		dragEl: V,
		parentEl: H,
		ghostEl: U,
		rootEl: W,
		nextEl: un,
		lastDownEl: dn,
		cloneEl: G,
		cloneHidden: fn,
		dragStarted: En,
		putSortable: q,
		activeSortable: Y.active,
		originalEvent: r,
		oldIndex: pn,
		oldDraggableIndex: mn,
		newIndex: K,
		newDraggableIndex: hn,
		hideGhostForTarget: Wn,
		unhideGhostForTarget: Gn,
		cloneNowHidden: function() {
			fn = !0;
		},
		cloneNowShown: function() {
			fn = !1;
		},
		dispatchSortableEvent: function(e) {
			B({
				sortable: t,
				name: e,
				originalEvent: r
			});
		}
	}, i));
};
function B(e) {
	cn(vt({
		putSortable: q,
		cloneEl: G,
		targetEl: V,
		rootEl: W,
		oldIndex: pn,
		oldDraggableIndex: mn,
		newIndex: K,
		newDraggableIndex: hn
	}, e));
}
var V, H, U, W, un, dn, G, fn, pn, K, mn, hn, gn, q, _n = !1, vn = !1, yn = [], bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn = !1, An = !1, jn, J, Mn = [], Nn = !1, Pn = [], Fn = typeof document < "u", In = At, Ln = Dt || Et ? "cssFloat" : "float", Rn = Fn && !jt && !At && "draggable" in document.createElement("div"), zn = function() {
	if (Fn) {
		if (Et) return !1;
		var e = document.createElement("x");
		return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
	}
}(), Bn = function(e, t) {
	var n = I(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = Vt(e, 0, t), a = Vt(e, 1, t), o = i && I(i), s = a && I(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + L(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + L(a).width;
	if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
	if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
	if (i && o.float && o.float !== "none") {
		var u = o.float === "left" ? "left" : "right";
		return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
	}
	return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[Ln] === "none" || a && n[Ln] === "none" && c + l > r) ? "vertical" : "horizontal";
}, Vn = function(e, t, n) {
	var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
	return r === o || i === s || r + a / 2 === o + c / 2;
}, Hn = function(e, t) {
	var n;
	return yn.some(function(r) {
		var i = r[R].options.emptyInsertThreshold;
		if (i && !Ht(r)) {
			var a = L(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
			if (o && s) return n = r;
		}
	}), n;
}, Un = function(e) {
	function t(e, n) {
		return function(r, i, a, o) {
			var s = r.options.group.name && i.options.group.name && r.options.group.name === i.options.group.name;
			if (e == null && (n || s)) return !0;
			if (e == null || e === !1) return !1;
			if (n && e === "clone") return e;
			if (typeof e == "function") return t(e(r, i, a, o), n)(r, i, a, o);
			var c = (n ? r : i).options.group.name;
			return e === !0 || typeof e == "string" && e === c || e.join && e.indexOf(c) > -1;
		};
	}
	var n = {}, r = e.group;
	r && yt(r) == "object" || (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
}, Wn = function() {
	!zn && U && I(U, "display", "none");
}, Gn = function() {
	!zn && U && I(U, "display", "");
};
Fn && !jt && document.addEventListener("click", function(e) {
	if (vn) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), vn = !1, !1;
}, !0);
var Kn = function(e) {
	if (V) {
		e = e.touches ? e.touches[0] : e;
		var t = Hn(e.clientX, e.clientY);
		if (t) {
			var n = {};
			for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
			n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[R]._onDragOver(n);
		}
	}
}, qn = function(e) {
	V && V.parentNode[R]._isOutsideThisEl(e.target);
};
function Y(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = xt({}, t), e[R] = this;
	var n = {
		group: null,
		sort: !0,
		disabled: !1,
		store: null,
		handle: null,
		draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
		swapThreshold: 1,
		invertSwap: !1,
		invertedSwapThreshold: null,
		removeCloneOnHide: !0,
		direction: function() {
			return Bn(e, this.options);
		},
		ghostClass: "sortable-ghost",
		chosenClass: "sortable-chosen",
		dragClass: "sortable-drag",
		ignore: "a, img",
		filter: null,
		preventOnFilter: !0,
		animation: 0,
		easing: null,
		setData: function(e, t) {
			e.setData("Text", t.textContent);
		},
		dropBubble: !1,
		dragoverBubble: !1,
		dataIdAttr: "data-id",
		delay: 0,
		delayOnTouchOnly: !1,
		touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
		forceFallback: !1,
		fallbackClass: "sortable-fallback",
		fallbackOnBody: !1,
		fallbackTolerance: 0,
		fallbackOffset: {
			x: 0,
			y: 0
		},
		supportPointer: Y.supportPointer !== !1 && "PointerEvent" in window && !kt,
		emptyInsertThreshold: 5
	};
	for (var r in sn.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in Un(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = !t.forceFallback && Rn, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? N(e, "pointerdown", this._onTapStart) : (N(e, "mousedown", this._onTapStart), N(e, "touchstart", this._onTapStart)), this.nativeDraggable && (N(e, "dragover", this), N(e, "dragenter", this)), yn.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), xt(this, tn());
}
Y.prototype = {
	constructor: Y,
	_isOutsideThisEl: function(e) {
		!this.el.contains(e) && e !== this.el && (Dn = null);
	},
	_getDirection: function(e, t) {
		return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, V) : this.options.direction;
	},
	_onTapStart: function(e) {
		if (e.cancelable) {
			var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
			if (rr(n), !V && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && kt && s && s.tagName.toUpperCase() === "SELECT") && (s = Ft(s, r.draggable, n, !1), !(s && s.animated) && dn !== s)) {
				if (pn = Ut(s), mn = Ut(s, r.draggable), typeof l == "function") {
					if (l.call(this, e, s, this)) {
						B({
							sortable: t,
							rootEl: c,
							name: "filter",
							targetEl: s,
							toEl: n,
							fromEl: n
						}), z("filter", t, { evt: e }), i && e.cancelable && e.preventDefault();
						return;
					}
				} else if (l && (l = l.split(",").some(function(r) {
					if (r = Ft(c, r.trim(), n, !1), r) return B({
						sortable: t,
						rootEl: r,
						name: "filter",
						targetEl: s,
						fromEl: n,
						toEl: n
					}), z("filter", t, { evt: e }), !0;
				}), l)) {
					i && e.cancelable && e.preventDefault();
					return;
				}
				r.handle && !Ft(c, r.handle, n, !1) || this._prepareDragStart(e, o, s);
			}
		}
	},
	_prepareDragStart: function(e, t, n) {
		var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
		if (n && !V && n.parentNode === i) {
			var c = L(n);
			if (W = i, V = n, H = V.parentNode, un = V.nextSibling, dn = n, gn = a.group, Y.dragged = V, bn = {
				target: V,
				clientX: (t || e).clientX,
				clientY: (t || e).clientY
			}, wn = bn.clientX - c.left, Tn = bn.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, V.style["will-change"] = "all", s = function() {
				z("delayEnded", r, { evt: e }), Y.eventCanceled ? r._onDrop() : (r._disableDelayedDragEvents(), !Ot && r.nativeDraggable && (V.draggable = !0), r._triggerDragStart(e, t), B({
					sortable: r,
					name: "choose",
					originalEvent: e
				}), F(V, a.chosenClass, !0));
			}, a.ignore.split(",").forEach(function(e) {
				Rt(V, e.trim(), Xn);
			}), N(o, "dragover", Kn), N(o, "mousemove", Kn), N(o, "touchmove", Kn), N(o, "mouseup", r._onDrop), N(o, "touchend", r._onDrop), N(o, "touchcancel", r._onDrop), Ot && this.nativeDraggable && (this.options.touchStartThreshold = 4, V.draggable = !0), z("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Dt || Et))) {
				if (Y.eventCanceled) {
					this._onDrop();
					return;
				}
				N(o, "mouseup", r._disableDelayedDrag), N(o, "touchend", r._disableDelayedDrag), N(o, "touchcancel", r._disableDelayedDrag), N(o, "mousemove", r._delayedDragTouchMoveHandler), N(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && N(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
			} else s();
		}
	},
	_delayedDragTouchMoveHandler: function(e) {
		var t = e.touches ? e.touches[0] : e;
		Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
	},
	_disableDelayedDrag: function() {
		V && Xn(V), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
	},
	_disableDelayedDragEvents: function() {
		var e = this.el.ownerDocument;
		P(e, "mouseup", this._disableDelayedDrag), P(e, "touchend", this._disableDelayedDrag), P(e, "touchcancel", this._disableDelayedDrag), P(e, "mousemove", this._delayedDragTouchMoveHandler), P(e, "touchmove", this._delayedDragTouchMoveHandler), P(e, "pointermove", this._delayedDragTouchMoveHandler);
	},
	_triggerDragStart: function(e, t) {
		t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? N(document, "pointermove", this._onTouchMove) : t ? N(document, "touchmove", this._onTouchMove) : N(document, "mousemove", this._onTouchMove) : (N(V, "dragend", this), N(W, "dragstart", this._onDragStart));
		try {
			document.selection ? ir(function() {
				document.selection.empty();
			}) : window.getSelection().removeAllRanges();
		} catch {}
	},
	_dragStarted: function(e, t) {
		if (_n = !1, W && V) {
			z("dragStarted", this, { evt: t }), this.nativeDraggable && N(document, "dragover", qn);
			var n = this.options;
			!e && F(V, n.dragClass, !1), F(V, n.ghostClass, !0), Y.active = this, e && this._appendGhost(), B({
				sortable: this,
				name: "start",
				originalEvent: t
			});
		} else this._nulling();
	},
	_emulateDragOver: function() {
		if (xn) {
			this._lastX = xn.clientX, this._lastY = xn.clientY, Wn();
			for (var e = document.elementFromPoint(xn.clientX, xn.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(xn.clientX, xn.clientY), e !== t);) t = e;
			if (V.parentNode[R]._isOutsideThisEl(e), t) do {
				if (t[R]) {
					var n = void 0;
					if (n = t[R]._onDragOver({
						clientX: xn.clientX,
						clientY: xn.clientY,
						target: e,
						rootEl: t
					}), n && !this.options.dragoverBubble) break;
				}
				e = t;
			} while (t = t.parentNode);
			Gn();
		}
	},
	_onTouchMove: function(e) {
		if (bn) {
			var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = U && Lt(U, !0), o = U && a && a.a, s = U && a && a.d, c = In && J && Wt(J), l = (i.clientX - bn.clientX + r.x) / (o || 1) + (c ? c[0] - Mn[0] : 0) / (o || 1), u = (i.clientY - bn.clientY + r.y) / (s || 1) + (c ? c[1] - Mn[1] : 0) / (s || 1);
			if (!Y.active && !_n) {
				if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
				this._onDragStart(e, !0);
			}
			if (U) {
				a ? (a.e += l - (Sn || 0), a.f += u - (Cn || 0)) : a = {
					a: 1,
					b: 0,
					c: 0,
					d: 1,
					e: l,
					f: u
				};
				var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
				I(U, "webkitTransform", d), I(U, "mozTransform", d), I(U, "msTransform", d), I(U, "transform", d), Sn = l, Cn = u, xn = i;
			}
			e.cancelable && e.preventDefault();
		}
	},
	_appendGhost: function() {
		if (!U) {
			var e = this.options.fallbackOnBody ? document.body : W, t = L(V, !0, In, !0, e), n = this.options;
			if (In) {
				for (J = e; I(J, "position") === "static" && I(J, "transform") === "none" && J !== document;) J = J.parentNode;
				J !== document.body && J !== document.documentElement ? (J === document && (J = zt()), t.top += J.scrollTop, t.left += J.scrollLeft) : J = zt(), Mn = Wt(J);
			}
			U = V.cloneNode(!0), F(U, n.ghostClass, !1), F(U, n.fallbackClass, !0), F(U, n.dragClass, !0), I(U, "transition", ""), I(U, "transform", ""), I(U, "box-sizing", "border-box"), I(U, "margin", 0), I(U, "top", t.top), I(U, "left", t.left), I(U, "width", t.width), I(U, "height", t.height), I(U, "opacity", "0.8"), I(U, "position", In ? "absolute" : "fixed"), I(U, "zIndex", "100000"), I(U, "pointerEvents", "none"), Y.ghost = U, e.appendChild(U), I(U, "transform-origin", wn / parseInt(U.style.width) * 100 + "% " + Tn / parseInt(U.style.height) * 100 + "%");
		}
	},
	_onDragStart: function(e, t) {
		var n = this, r = e.dataTransfer, i = n.options;
		z("dragStart", this, { evt: e }), Y.eventCanceled ? this._onDrop() : (z("setupClone", this), Y.eventCanceled || (G = $t(V), G.removeAttribute("id"), G.draggable = !1, G.style["will-change"] = "", this._hideClone(), F(G, this.options.chosenClass, !1), Y.clone = G), n.cloneId = ir(function() {
			z("clone", n), !Y.eventCanceled && (n.options.removeCloneOnHide || W.insertBefore(G, V), n._hideClone(), B({
				sortable: n,
				name: "clone"
			}));
		}), !t && F(V, i.dragClass, !0), t ? (vn = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (P(document, "mouseup", n._onDrop), P(document, "touchend", n._onDrop), P(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, V)), N(document, "drop", n), I(V, "transform", "translateZ(0)")), _n = !0, n._dragStartId = ir(n._dragStarted.bind(n, t, e)), N(document, "selectstart", n), En = !0, kt && I(document.body, "user-select", "none"));
	},
	_onDragOver: function(e) {
		var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = Y.active, l = gn === s, u = o.sort, d = q || c, f, p = this, m = !1;
		if (Nn) return;
		function h(o, s) {
			z(o, p, vt({
				evt: e,
				isOwner: l,
				axis: f ? "vertical" : "horizontal",
				revert: a,
				dragRect: r,
				targetRect: i,
				canSort: u,
				fromSortable: d,
				target: n,
				completed: _,
				onMove: function(n, i) {
					return Yn(W, t, V, r, n, L(n), e, i);
				},
				changed: v
			}, s));
		}
		function g() {
			h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
		}
		function _(r) {
			return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (F(V, q ? q.options.ghostClass : c.options.ghostClass, !1), F(V, o.ghostClass, !0)), q !== p && p !== Y.active ? q = p : p === Y.active && q && (q = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
				h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
			}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === V && !V.animated || n === t && !n.animated) && (Dn = null), !o.dragoverBubble && !e.rootEl && n !== document && (V.parentNode[R]._isOutsideThisEl(e.target), !r && Kn(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
		}
		function v() {
			K = Ut(V), hn = Ut(V, o.draggable), B({
				sortable: p,
				name: "change",
				toEl: t,
				newIndex: K,
				newDraggableIndex: hn,
				originalEvent: e
			});
		}
		if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = Ft(n, o.draggable, t, !0), h("dragOver"), Y.eventCanceled) return m;
		if (V.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
		if (vn = !1, c && !o.disabled && (l ? u || (a = H !== W) : q === this || (this.lastPutMode = gn.checkPull(this, c, V, e)) && s.checkPut(this, c, V, e))) {
			if (f = this._getDirection(e, n) === "vertical", r = L(V), h("dragOverValid"), Y.eventCanceled) return m;
			if (a) return H = W, g(), this._hideClone(), h("revert"), Y.eventCanceled || (un ? W.insertBefore(V, un) : W.appendChild(V)), _(!0);
			var y = Ht(t, o.draggable);
			if (!y || $n(e, f, this) && !y.animated) {
				if (y === V) return _(!1);
				if (y && t === e.target && (n = y), n && (i = L(n)), Yn(W, t, V, r, n, i, e, !!n) !== !1) return g(), y && y.nextSibling ? t.insertBefore(V, y.nextSibling) : t.appendChild(V), H = t, v(), _(!0);
			} else if (y && Qn(e, f, this)) {
				var b = Vt(t, 0, o, !0);
				if (b === V) return _(!1);
				if (n = b, i = L(n), Yn(W, t, V, r, n, i, e, !1) !== !1) return g(), t.insertBefore(V, b), H = t, v(), _(!0);
			} else if (n.parentNode === t) {
				i = L(n);
				var x = 0, S, C = V.parentNode !== t, w = !Vn(V.animated && V.toRect || r, n.animated && n.toRect || i, f), T = f ? "top" : "left", E = Bt(n, "top", "top") || Bt(V, "top", "top"), ee = E ? E.scrollTop : void 0;
				Dn !== n && (S = i[T], kn = !1, An = !w && o.invertSwap || C), x = er(e, n, i, f, w ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, An, Dn === n);
				var te;
				if (x !== 0) {
					var ne = Ut(V);
					do
						ne -= x, te = H.children[ne];
					while (te && (I(te, "display") === "none" || te === U));
				}
				if (x === 0 || te === n) return _(!1);
				Dn = n, On = x;
				var D = n.nextElementSibling, re = !1;
				re = x === 1;
				var ie = Yn(W, t, V, r, n, i, e, re);
				if (ie !== !1) return (ie === 1 || ie === -1) && (re = ie === 1), Nn = !0, setTimeout(Zn, 30), g(), re && !D ? t.appendChild(V) : n.parentNode.insertBefore(V, re ? D : n), E && Qt(E, 0, ee - E.scrollTop), H = V.parentNode, S !== void 0 && !An && (jn = Math.abs(S - L(n)[T])), v(), _(!0);
			}
			if (t.contains(V)) return _(!1);
		}
		return !1;
	},
	_ignoreWhileAnimating: null,
	_offMoveEvents: function() {
		P(document, "mousemove", this._onTouchMove), P(document, "touchmove", this._onTouchMove), P(document, "pointermove", this._onTouchMove), P(document, "dragover", Kn), P(document, "mousemove", Kn), P(document, "touchmove", Kn);
	},
	_offUpEvents: function() {
		var e = this.el.ownerDocument;
		P(e, "mouseup", this._onDrop), P(e, "touchend", this._onDrop), P(e, "pointerup", this._onDrop), P(e, "touchcancel", this._onDrop), P(document, "selectstart", this);
	},
	_onDrop: function(e) {
		var t = this.el, n = this.options;
		K = Ut(V), hn = Ut(V, n.draggable), z("drop", this, { evt: e }), H = V && V.parentNode, K = Ut(V), hn = Ut(V, n.draggable), Y.eventCanceled || (_n = !1, An = !1, kn = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), ar(this.cloneId), ar(this._dragStartId), this.nativeDraggable && (P(document, "drop", this), P(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), kt && I(document.body, "user-select", ""), I(V, "transform", ""), e && (En && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), U && U.parentNode && U.parentNode.removeChild(U), (W === H || q && q.lastPutMode !== "clone") && G && G.parentNode && G.parentNode.removeChild(G), V && (this.nativeDraggable && P(V, "dragend", this), Xn(V), V.style["will-change"] = "", En && !_n && F(V, q ? q.options.ghostClass : this.options.ghostClass, !1), F(V, this.options.chosenClass, !1), B({
			sortable: this,
			name: "unchoose",
			toEl: H,
			newIndex: null,
			newDraggableIndex: null,
			originalEvent: e
		}), W === H ? K !== pn && K >= 0 && (B({
			sortable: this,
			name: "update",
			toEl: H,
			originalEvent: e
		}), B({
			sortable: this,
			name: "sort",
			toEl: H,
			originalEvent: e
		})) : (K >= 0 && (B({
			rootEl: H,
			name: "add",
			toEl: H,
			fromEl: W,
			originalEvent: e
		}), B({
			sortable: this,
			name: "remove",
			toEl: H,
			originalEvent: e
		}), B({
			rootEl: H,
			name: "sort",
			toEl: H,
			fromEl: W,
			originalEvent: e
		}), B({
			sortable: this,
			name: "sort",
			toEl: H,
			originalEvent: e
		})), q && q.save()), Y.active && ((K == null || K === -1) && (K = pn, hn = mn), B({
			sortable: this,
			name: "end",
			toEl: H,
			originalEvent: e
		}), this.save())))), this._nulling();
	},
	_nulling: function() {
		z("nulling", this), W = V = H = U = un = G = dn = fn = bn = xn = En = K = hn = pn = mn = Dn = On = q = gn = Y.dragged = Y.ghost = Y.clone = Y.active = null, Pn.forEach(function(e) {
			e.checked = !0;
		}), Pn.length = Sn = Cn = 0;
	},
	handleEvent: function(e) {
		switch (e.type) {
			case "drop":
			case "dragend":
				this._onDrop(e);
				break;
			case "dragenter":
			case "dragover":
				V && (this._onDragOver(e), Jn(e));
				break;
			case "selectstart": e.preventDefault();
		}
	},
	toArray: function() {
		for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], Ft(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || nr(t));
		return e;
	},
	sort: function(e, t) {
		var n = {}, r = this.el;
		this.toArray().forEach(function(e, t) {
			var i = r.children[t];
			Ft(i, this.options.draggable, r, !1) && (n[e] = i);
		}, this), t && this.captureAnimationState(), e.forEach(function(e) {
			n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
		}), t && this.animateAll();
	},
	save: function() {
		var e = this.options.store;
		e && e.set && e.set(this);
	},
	closest: function(e, t) {
		return Ft(e, t || this.options.draggable, this.el, !1);
	},
	option: function(e, t) {
		var n = this.options;
		if (t === void 0) return n[e];
		var r = sn.modifyOption(this, e, t);
		n[e] = r === void 0 ? t : r, e === "group" && Un(n);
	},
	destroy: function() {
		z("destroy", this);
		var e = this.el;
		e[R] = null, P(e, "mousedown", this._onTapStart), P(e, "touchstart", this._onTapStart), P(e, "pointerdown", this._onTapStart), this.nativeDraggable && (P(e, "dragover", this), P(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
			e.removeAttribute("draggable");
		}), this._onDrop(), this._disableDelayedDragEvents(), yn.splice(yn.indexOf(this.el), 1), this.el = e = null;
	},
	_hideClone: function() {
		if (!fn) {
			if (z("hideClone", this), Y.eventCanceled) return;
			I(G, "display", "none"), this.options.removeCloneOnHide && G.parentNode && G.parentNode.removeChild(G), fn = !0;
		}
	},
	_showClone: function(e) {
		if (e.lastPutMode !== "clone") this._hideClone();
		else if (fn) {
			if (z("showClone", this), Y.eventCanceled) return;
			V.parentNode == W && !this.options.group.revertClone ? W.insertBefore(G, V) : un ? W.insertBefore(G, un) : W.appendChild(G), this.options.group.revertClone && this.animate(V, G), I(G, "display", ""), fn = !1;
		}
	}
};
function Jn(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function Yn(e, t, n, r, i, a, o, s) {
	var c, l = e[R], u = l.options.onMove, d;
	return window.CustomEvent && !Et && !Dt ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event"), c.initEvent("move", !0, !0)), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || L(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function Xn(e) {
	e.draggable = !1;
}
function Zn() {
	Nn = !1;
}
function Qn(e, t, n) {
	var r = L(Vt(n.el, 0, n.options, !0)), i = en(n.el, n.options, U), a = 10;
	return t ? e.clientX < i.left - a || e.clientY < r.top && e.clientX < r.right : e.clientY < i.top - a || e.clientY < r.bottom && e.clientX < r.left;
}
function $n(e, t, n) {
	var r = L(Ht(n.el, n.options.draggable)), i = en(n.el, n.options, U), a = 10;
	return t ? e.clientX > i.right + a || e.clientY > r.bottom && e.clientX > r.left : e.clientY > i.bottom + a || e.clientX > r.right && e.clientY > r.top;
}
function er(e, t, n, r, i, a, o, s) {
	var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
	if (!o) {
		if (s && jn < l * i) {
			if (!kn && (On === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (kn = !0), kn) f = !0;
			else if (On === 1 ? c < u + jn : c > d - jn) return -On;
		} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return tr(t);
	}
	return f ||= o, f && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
}
function tr(e) {
	return Ut(V) < Ut(e) ? 1 : -1;
}
function nr(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function rr(e) {
	Pn.length = 0;
	for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
		var r = t[n];
		r.checked && Pn.push(r);
	}
}
function ir(e) {
	return setTimeout(e, 0);
}
function ar(e) {
	return clearTimeout(e);
}
Fn && N(document, "touchmove", function(e) {
	(Y.active || _n) && e.cancelable && e.preventDefault();
}), Y.utils = {
	on: N,
	off: P,
	css: I,
	find: Rt,
	is: function(e, t) {
		return !!Ft(e, t, e, !1);
	},
	extend: qt,
	throttle: Xt,
	closest: Ft,
	toggleClass: F,
	clone: $t,
	index: Ut,
	nextTick: ir,
	cancelNextTick: ar,
	detectDirection: Bn,
	getChild: Vt
}, Y.get = function(e) {
	return e[R];
}, Y.mount = function() {
	var e = [...arguments];
	e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
		if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
		e.utils && (Y.utils = vt(vt({}, Y.utils), e.utils)), sn.mount(e);
	});
}, Y.create = function(e, t) {
	return new Y(e, t);
}, Y.version = wt;
var X = [], or, sr, cr = !1, lr, ur, dr, fr;
function pr() {
	function e() {
		for (var e in this.defaults = {
			scroll: !0,
			forceAutoScrollFallback: !1,
			scrollSensitivity: 30,
			scrollSpeed: 10,
			bubbleScroll: !0
		}, this) e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
	}
	return e.prototype = {
		dragStarted: function(e) {
			var t = e.originalEvent;
			this.sortable.nativeDraggable ? N(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? N(document, "pointermove", this._handleFallbackAutoScroll) : t.touches ? N(document, "touchmove", this._handleFallbackAutoScroll) : N(document, "mousemove", this._handleFallbackAutoScroll);
		},
		dragOverCompleted: function(e) {
			var t = e.originalEvent;
			!this.options.dragOverBubble && !t.rootEl && this._handleAutoScroll(t);
		},
		drop: function() {
			this.sortable.nativeDraggable ? P(document, "dragover", this._handleAutoScroll) : (P(document, "pointermove", this._handleFallbackAutoScroll), P(document, "touchmove", this._handleFallbackAutoScroll), P(document, "mousemove", this._handleFallbackAutoScroll)), hr(), mr(), Zt();
		},
		nulling: function() {
			dr = sr = or = cr = fr = lr = ur = null, X.length = 0;
		},
		_handleFallbackAutoScroll: function(e) {
			this._handleAutoScroll(e, !0);
		},
		_handleAutoScroll: function(e, t) {
			var n = this, r = (e.touches ? e.touches[0] : e).clientX, i = (e.touches ? e.touches[0] : e).clientY, a = document.elementFromPoint(r, i);
			if (dr = e, t || this.options.forceAutoScrollFallback || Dt || Et || kt) {
				gr(e, this.options, a, t);
				var o = Kt(a, !0);
				cr && (!fr || r !== lr || i !== ur) && (fr && hr(), fr = setInterval(function() {
					var a = Kt(document.elementFromPoint(r, i), !0);
					a !== o && (o = a, mr()), gr(e, n.options, a, t);
				}, 10), lr = r, ur = i);
			} else {
				if (!this.options.bubbleScroll || Kt(a, !0) === zt()) {
					mr();
					return;
				}
				gr(e, this.options, Kt(a, !1), !1);
			}
		}
	}, xt(e, {
		pluginName: "scroll",
		initializeByDefault: !0
	});
}
function mr() {
	X.forEach(function(e) {
		clearInterval(e.pid);
	}), X = [];
}
function hr() {
	clearInterval(fr);
}
var gr = Xt(function(e, t, n, r) {
	if (t.scroll) {
		var i = (e.touches ? e.touches[0] : e).clientX, a = (e.touches ? e.touches[0] : e).clientY, o = t.scrollSensitivity, s = t.scrollSpeed, c = zt(), l = !1, u;
		sr !== n && (sr = n, mr(), or = t.scroll, u = t.scrollFn, or === !0 && (or = Kt(n, !0)));
		var d = 0, f = or;
		do {
			var p = f, m = L(p), h = m.top, g = m.bottom, _ = m.left, v = m.right, y = m.width, b = m.height, x = void 0, S = void 0, C = p.scrollWidth, w = p.scrollHeight, T = I(p), E = p.scrollLeft, ee = p.scrollTop;
			p === c ? (x = y < C && (T.overflowX === "auto" || T.overflowX === "scroll" || T.overflowX === "visible"), S = b < w && (T.overflowY === "auto" || T.overflowY === "scroll" || T.overflowY === "visible")) : (x = y < C && (T.overflowX === "auto" || T.overflowX === "scroll"), S = b < w && (T.overflowY === "auto" || T.overflowY === "scroll"));
			var te = x && (Math.abs(v - i) <= o && E + y < C) - (Math.abs(_ - i) <= o && !!E), ne = S && (Math.abs(g - a) <= o && ee + b < w) - (Math.abs(h - a) <= o && !!ee);
			if (!X[d]) for (var D = 0; D <= d; D++) X[D] || (X[D] = {});
			(X[d].vx != te || X[d].vy != ne || X[d].el !== p) && (X[d].el = p, X[d].vx = te, X[d].vy = ne, clearInterval(X[d].pid), (te != 0 || ne != 0) && (l = !0, X[d].pid = setInterval(function() {
				r && this.layer === 0 && Y.active._onTouchMove(dr);
				var t = X[this.layer].vy ? X[this.layer].vy * s : 0, n = X[this.layer].vx ? X[this.layer].vx * s : 0;
				typeof u == "function" && u.call(Y.dragged.parentNode[R], n, t, e, dr, X[this.layer].el) !== "continue" || Qt(X[this.layer].el, n, t);
			}.bind({ layer: d }), 24))), d++;
		} while (t.bubbleScroll && f !== c && (f = Kt(f, !1)));
		cr = l;
	}
}, 30), _r = function(e) {
	var t = e.originalEvent, n = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, o = e.hideGhostForTarget, s = e.unhideGhostForTarget;
	if (t) {
		var c = n || i;
		o();
		var l = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(l.clientX, l.clientY);
		s(), c && !c.el.contains(u) && (a("spill"), this.onSpill({
			dragEl: r,
			putSortable: n
		}));
	}
};
function vr() {}
vr.prototype = {
	startIndex: null,
	dragStart: function(e) {
		var t = e.oldDraggableIndex;
		this.startIndex = t;
	},
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable;
		this.sortable.captureAnimationState(), n && n.captureAnimationState();
		var r = Vt(this.sortable.el, this.startIndex, this.options);
		r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
	},
	drop: _r
}, xt(vr, { pluginName: "revertOnSpill" });
function yr() {}
yr.prototype = {
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable || this.sortable;
		n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
	},
	drop: _r
}, xt(yr, { pluginName: "removeOnSpill" }), Y.mount(new pr()), Y.mount(yr, vr);
function br(e) {
	return e == null ? e : JSON.parse(JSON.stringify(e));
}
function xr(e) {
	h() && te(e);
}
function Sr(e) {
	h() ? E(e) : S(e);
}
var Cr = null, wr = null;
function Tr(e = null, t = null) {
	Cr = e, wr = t;
}
function Er() {
	return {
		data: Cr,
		clonedData: wr
	};
}
var Dr = Symbol("cloneElement");
function Or(...e) {
	let t = h()?.proxy, n = null, r = e[0], [, i, a] = e;
	Array.isArray(j(i)) || (a = i, i = null);
	let o = null, { immediate: s = !0, clone: c = br, forceFallback: l, fallbackOnBody: u, customUpdate: d } = j(a) ?? {};
	function f(e) {
		let { from: t, oldIndex: r, item: a } = e, o = Array.from(t.childNodes);
		n = l && !u ? o.slice(0, -1) : o;
		let s = j(j(i)?.[r]), d = c(s);
		Tr(s, d), a[Dr] = d;
	}
	function p(e) {
		let t = e.item[Dr];
		if (!ot(t)) {
			if (lt(e.item), y(i)) {
				let n = [...j(i)];
				i.value = at(n, e.newDraggableIndex, t);
				return;
			}
			at(j(i), e.newDraggableIndex, t);
		}
	}
	function m(e) {
		let { from: t, item: n, oldIndex: r, oldDraggableIndex: a, pullMode: o, clone: s } = e;
		if (ct(t, n, r), o === "clone") lt(s);
		else if (y(i)) {
			let e = [...j(i)];
			i.value = it(e, a);
		} else it(j(i), a);
	}
	function g(e) {
		if (d) {
			d(e);
			return;
		}
		let { from: t, item: n, oldIndex: r, oldDraggableIndex: a, newDraggableIndex: o } = e;
		if (lt(n), ct(t, n, r), y(i)) {
			let e = [...j(i)];
			i.value = tt(e, a, o);
		} else tt(j(i), a, o);
	}
	function _(e) {
		let { newIndex: t, oldIndex: r, from: i, to: a } = e, o = null, s = t === r && i === a;
		try {
			if (s) {
				let e = null;
				n?.some((t, r) => {
					if (e && n?.length !== a.childNodes.length) return i.insertBefore(e, t.nextSibling), !0;
					let o = a.childNodes[r];
					e = a?.replaceChild(t, o);
				});
			}
		} catch (e) {
			o = e;
		} finally {
			n = null;
		}
		S(() => {
			if (Tr(), o) throw o;
		});
	}
	let v = {
		onUpdate: g,
		onStart: f,
		onAdd: p,
		onRemove: m,
		onEnd: _
	};
	function b(e) {
		let n = j(r);
		return e ||= st(n) ? ut(n, t?.$el) : n, e && !pt(e) && (e = e.$el), e || et("Root element not found"), e;
	}
	function x() {
		let e = j(a) ?? {}, { immediate: t, clone: n } = e, r = Ze(e, ["immediate", "clone"]);
		return mt(r, (e, t) => {
			ht(e) && (r[e] = (e, ...n) => (gt(e, Er()), t(e, ...n)));
		}), ft(i === null ? {} : v, r);
	}
	let C = (e) => {
		e = b(e), o && w.destroy(), o = new Y(e, x());
	};
	ge(() => a, () => {
		o && mt(x(), (e, t) => {
			o?.option(e, t);
		});
	}, { deep: !0 });
	let w = {
		option: (e, t) => o?.option(e, t),
		destroy: () => {
			o?.destroy(), o = null;
		},
		save: () => o?.save(),
		toArray: () => o?.toArray(),
		closest: (...e) => o?.closest(...e)
	};
	return Sr(() => {
		s && C();
	}), xr(w.destroy), Xe({
		start: C,
		pause: () => w?.option("disabled", !0),
		resume: () => w?.option("disabled", !1)
	}, w);
}
var kr = [
	"update",
	"start",
	"add",
	"remove",
	"choose",
	"unchoose",
	"end",
	"sort",
	"filter",
	"clone",
	"move",
	"change"
], Ar = [
	"clone",
	"animation",
	"ghostClass",
	"group",
	"sort",
	"disabled",
	"store",
	"handle",
	"draggable",
	"swapThreshold",
	"invertSwap",
	"invertedSwapThreshold",
	"removeCloneOnHide",
	"direction",
	"chosenClass",
	"dragClass",
	"ignore",
	"filter",
	"preventOnFilter",
	"easing",
	"setData",
	"dropBubble",
	"dragoverBubble",
	"dataIdAttr",
	"delay",
	"delayOnTouchOnly",
	"touchStartThreshold",
	"forceFallback",
	"fallbackClass",
	"fallbackOnBody",
	"fallbackTolerance",
	"fallbackOffset",
	"supportPointer",
	"emptyInsertThreshold",
	"scroll",
	"forceAutoScrollFallback",
	"scrollSensitivity",
	"scrollSpeed",
	"bubbleScroll",
	"modelValue",
	"tag",
	"target",
	"customUpdate",
	...kr.map((e) => `on${e.replace(/^\S/, (e) => e.toUpperCase())}`)
], jr = p({
	name: "VueDraggable",
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: Ar,
	emits: ["update:modelValue", ...kr],
	setup(e, { slots: t, emit: n, expose: r, attrs: i }) {
		let o = kr.reduce((e, t) => {
			let r = `on${t.replace(/^\S/, (e) => e.toUpperCase())}`;
			return e[r] = (...e) => n(t, ...e), e;
		}, {}), s = a(() => {
			let t = de(e), { modelValue: n } = t, r = Ze(t, ["modelValue"]), a = Object.entries(r).reduce((e, [t, n]) => {
				let r = j(n);
				return r !== void 0 && (e[t] = r), e;
			}, {});
			return Xe(Xe({}, o), rt(Xe(Xe({}, i), a)));
		}), c = a({
			get: () => e.modelValue,
			set: (e) => n("update:modelValue", e)
		}), l = ae(), u = ie(Or(e.target || l, c, s));
		return r(u), () => g(e.tag || "div", { ref: l }, (t?.default)?.call(t, u));
	}
}), Mr = {
	mounted: "mounted",
	unmounted: "unmounted"
};
Mr.mounted, Mr.unmounted;
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/constants/globals.mjs
var Nr = typeof window < "u";
Nr && ("ontouchstart" in window || window.navigator.maxTouchPoints), Nr && "matchMedia" in window && window.matchMedia;
var Pr = Nr && "ResizeObserver" in window, Fr = Nr && "IntersectionObserver" in window;
Nr && "MutationObserver" in window, process.env.NODE_ENV !== "production" !== void 0 && process.env.NODE_ENV !== "production" || process.env.VITE_LOGGER_ENABLED !== void 0 && process.env.VITE_LOGGER_ENABLED;
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/utilities/errors.mjs
var Ir = class extends Error {
	name = "V0Error";
	code;
	key;
	plugin;
	palette;
	seed;
	variant;
	adapter;
	prefix;
	value;
	constructor(e, t) {
		let { cause: n, ...r } = t;
		super(e, /* @__PURE__ */ Ce(n) ? void 0 : { cause: n }), this.code = t.code;
		for (let [e, t] of Object.entries(r)) je.has(e) || (this[e] = t);
	}
};
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createContext/index.mjs
function Lr(e, t) {
	let n = v(e, t);
	if (/* @__PURE__ */ Ce(n)) throw new Ir(`Context "${String(e)}" not found. Ensure it's provided by an ancestor.`, {
		code: "V0_CONTEXT_MISSING",
		key: e
	});
	return n;
}
function Rr(e, t, n) {
	return n ? n.provide(e, t) : re(e, t), t;
}
function zr(e, t) {
	if (/* @__PURE__ */ M(e) || /* @__PURE__ */ Se(e)) {
		process.env.NODE_ENV !== "production" && /* @__PURE__ */ M(e) && !e.includes(":") && console.warn(`[v0:context] String key "${e}" has no namespace separator. Use "namespace:key" format (e.g. "v0:theme") to prevent collisions.`);
		let n = e;
		function r(e, t) {
			return Rr(n, e, t);
		}
		function i() {
			return Lr(n, t);
		}
		return [i, r];
	}
	let n = /* @__PURE__ */ Te(e) ? e.suffix : void 0;
	function r(e, t, r) {
		return Rr(n ? `${e}:${n}` : e, t, r);
	}
	function i(e, t) {
		return Lr(n ? `${e}:${n}` : e, t);
	}
	return [i, r];
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createTrinity/index.mjs
function Br(e, t, n) {
	if (/* @__PURE__ */ M(e)) {
		let [n, r] = zr(e), i = t;
		return [
			n,
			(e = i, t) => r(e, t),
			i
		];
	}
	let r = t, i = n;
	return [
		e,
		(e = i, t) => r(e, t),
		i
	];
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createPlugin/index.mjs
var Vr = Symbol.for("v0:installed-plugins");
function Hr(e) {
	let t = e._context;
	return t[Vr] ??= /* @__PURE__ */ new Map();
}
function Ur(e, t, n) {
	let r = Hr(e).get(t);
	r && (r.context = n);
}
function Wr(e) {
	/* v8 ignore next -- __DEV__ is a build-time constant; production short-circuits */
	!/* @__PURE__ */ Ce(process.env.NODE_ENV !== "production") && process.env.NODE_ENV !== "production" && Nr && import("./devtools-CgczuguQ.js").then((t) => t.sync(e, Hr(e)));
}
function Gr(e) {
	return { install(t) {
		t.runWithContext(() => {
			let n = Hr(t);
			n.has(e.namespace) || (n.set(e.namespace, {
				namespace: e.namespace,
				devtools: e.devtools === !0,
				inspect: e.inspect
			}), e.provide(t), e.setup?.(t), e.devtools && Wr(t));
		});
	} };
}
function Kr(e) {
	return e.startsWith("v0:") ? e.slice(3) : e;
}
function qr() {
	return Lr("v0:storage");
}
function Jr(e, t, n) {
	function r(n = {}) {
		let { namespace: r = e, persist: i, devtools: a, ...o } = n;
		return Br(r, t(o));
	}
	function i(t = {}) {
		let { namespace: i = e, persist: a, devtools: o, ...s } = t, c = o ?? n?.devtools ?? !1, l = n?.inspect, u;
		return Gr({
			namespace: i,
			devtools: c,
			inspect: l ? (e) => l(e) : void 0,
			provide: (e) => {
				let [, t, o] = r({
					...s,
					namespace: i
				});
				if (u = o, t(u, e), Ur(e, i, u), a && n?.restore) {
					let e = qr(), t = Kr(i), r = e.get(t);
					/* @__PURE__ */ Ae(r.value) || n.restore(u, r.value);
				}
			},
			setup: n?.setup || a ? (e) => {
				let t = u;
				if (n?.setup?.(t, e, s), a && n?.persist) {
					let r = qr(), a = Kr(i), o = r.get(a), s = ge(() => n.persist(t), (e) => {
						o.value = e;
					});
					e.onUnmount(s);
				}
			} : void 0
		});
	}
	function a(t = e) {
		if (n?.fallback) {
			if (!_()) return n.fallback(t);
			let e = v(t, void 0);
			return /* @__PURE__ */ Ce(e) ? n.fallback(t) : e;
		}
		return Lr(t);
	}
	return [
		r,
		i,
		a
	];
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/toElement/index.mjs
function Yr(e) {
	let t = e.$el;
	if (/* @__PURE__ */ we(t)) return t;
	let n = e.$?.subTree;
	for (; !/* @__PURE__ */ Ae(n?.component);) n = n.component.subTree;
	let r = n?.anchor;
	if (/* @__PURE__ */ Ae(r)) return;
	let i = n?.el?.nextSibling;
	for (; !/* @__PURE__ */ Ae(i) && i !== r;) {
		if (/* @__PURE__ */ we(i)) return i;
		i = i.nextSibling;
	}
}
/* #__NO_SIDE_EFFECTS__ */
function Xr(e) {
	if (!e) return;
	if (/* @__PURE__ */ we(e)) return e;
	let t = /* @__PURE__ */ be(e) ? e() : /* @__PURE__ */ Te(e) && "value" in e ? e.value : e;
	if (t) {
		if (/* @__PURE__ */ we(t)) return t;
		if (/* @__PURE__ */ Te(t) && "$el" in t) return Yr(t);
	}
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useHydration/index.mjs
function Zr() {
	let e = k(!1), t = k(!1);
	function n() {
		e.value = !0;
	}
	function r() {
		t.value = !0;
	}
	return {
		isHydrated: O(e),
		isSettled: O(t),
		hydrate: n,
		settle: r
	};
}
function Qr() {
	return {
		isHydrated: O(k(!0)),
		isSettled: O(k(!0)),
		hydrate: () => {},
		settle: () => {}
	};
}
var [$r, ei, ti] = /* @__PURE__ */ Jr("v0:hydration", () => Zr(), {
	fallback: () => Qr(),
	setup: (e, t) => {
		let { mount: n } = t;
		t.mount = (...r) => {
			let i = n(...r);
			return S().then(() => {
				e.hydrate(), S().then(() => e.settle());
			}), t.mount = n, i;
		};
	}
});
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createObserver/index.mjs
function ni(e, t, n) {
	let { isHydrated: r } = ti(), i = A(() => /* @__PURE__ */ Xr(e)), a = k(void 0), o = k(!1), s = A(() => !!a.value && !o.value);
	function c(e) {
		n.onEntry?.(e), t(e), n.once && (!n.shouldStop || n.shouldStop(e)) && m();
	}
	function l() {
		if (/* @__PURE__ */ De(a.value)) return;
		let e = i.value;
		if (r.value && n.supports && /* @__PURE__ */ we(e) && !o.value && (a.value = n.create(c), n.observe(a.value, e), n.immediate)) {
			let r = n.immediate(e);
			n.onceIncludesImmediate ? c(r) : (n.onEntry?.(r), t(r));
		}
	}
	ge(i, (e, t) => {
		(t || a.value) && d(), r.value && /* @__PURE__ */ we(e) && l();
	}, { immediate: !0 });
	let u;
	r.value || (u = ge(() => r.value, (e) => {
		e && /* @__PURE__ */ we(i.value) && !a.value && (l(), u?.(), u = void 0);
	}));
	function d() {
		a.value &&= (a.value.disconnect(), void 0);
	}
	function f() {
		o.value = !0, n.onPause?.(), a.value?.disconnect();
	}
	function p() {
		o.value = !1, l();
	}
	function m() {
		u?.(), u = void 0, d(), a.value = null;
	}
	return ee(m, !0), {
		isActive: O(s),
		isPaused: O(o),
		pause: f,
		resume: p,
		stop: m
	};
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useResizeObserver/index.mjs
/* #__NO_SIDE_EFFECTS__ */
function ri(e) {
	let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = {
		top: /* @__PURE__ */ Oe(n.paddingTop),
		left: /* @__PURE__ */ Oe(n.paddingLeft),
		right: /* @__PURE__ */ Oe(n.paddingRight),
		bottom: /* @__PURE__ */ Oe(n.paddingBottom)
	}, i = r.left + r.right, a = r.top + r.bottom, o = /* @__PURE__ */ Oe(n.borderLeftWidth) + /* @__PURE__ */ Oe(n.borderRightWidth), s = /* @__PURE__ */ Oe(n.borderTopWidth) + /* @__PURE__ */ Oe(n.borderBottomWidth), c = n.boxSizing === "border-box", l = /* @__PURE__ */ Oe(n.width, t.width), u = /* @__PURE__ */ Oe(n.height, t.height), d = {
		border: c ? l : l + i + o,
		content: Math.max(0, c ? l - i - o : l)
	}, f = {
		border: c ? u : u + a + s,
		content: Math.max(0, c ? u - a - s : u)
	}, p = /* @__PURE__ */ M(n.writingMode) && n.writingMode.startsWith("vertical"), m = p ? f : d, h = p ? d : f;
	return {
		contentRect: {
			width: d.content,
			height: f.content,
			top: r.top,
			left: r.left
		},
		borderBoxSize: [{
			inlineSize: m.border,
			blockSize: h.border
		}],
		contentBoxSize: [{
			inlineSize: m.content,
			blockSize: h.content
		}],
		target: e
	};
}
function ii(e, t, n = {}) {
	return ni(e, t, {
		supports: Pr,
		once: n.once,
		create: (e) => new ResizeObserver((t) => {
			e(t.map((e) => {
				let t = e.borderBoxSize && e.contentBoxSize ? e : /* @__PURE__ */ ri(e.target);
				return {
					contentRect: {
						width: e.contentRect.width,
						height: e.contentRect.height,
						top: e.contentRect.top,
						left: e.contentRect.left
					},
					borderBoxSize: t.borderBoxSize,
					contentBoxSize: t.contentBoxSize,
					target: e.target
				};
			}));
		}),
		observe: (e, t) => e.observe(t, { box: n.box ?? "content-box" }),
		immediate: n.immediate ? (e) => [/* @__PURE__ */ ri(e)] : void 0
	});
}
function ai(e) {
	let t = k(0), n = k(0), { pause: r, resume: i, stop: a, isActive: o, isPaused: s } = ii(e, (e) => {
		let r = e[0];
		/* v8 ignore next 4 -- defensive: ResizeObserver always passes an entry array with at least one entry */
		r && (t.value = r.contentRect.width, n.value = r.contentRect.height);
	}, { immediate: !0 });
	function c() {
		t.value = 0, n.value = 0, r();
	}
	return {
		width: O(t),
		height: O(n),
		isActive: O(o),
		isPaused: O(s),
		pause: c,
		resume: i,
		stop: a
	};
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useIntersectionObserver/index.mjs
function oi(e, t, n = {}) {
	let r = k(!1);
	return {
		...ni(e, t, {
			supports: Fr,
			once: n.once,
			create: (e) => new IntersectionObserver((t) => {
				e(t.map((e) => ({
					boundingClientRect: e.boundingClientRect,
					intersectionRatio: e.intersectionRatio,
					intersectionRect: e.intersectionRect,
					isIntersecting: e.isIntersecting,
					rootBounds: e.rootBounds,
					target: e.target,
					time: e.time
				})));
			}, {
				root: n.root ?? null,
				rootMargin: n.rootMargin ?? "0px",
				threshold: n.threshold ?? 0
			}),
			observe: (e, t) => e.observe(t),
			onEntry: (e) => {
				let t = e.at(-1);
				/* v8 ignore next -- defensive: IntersectionObserver always emits at least one entry */
				t && (r.value = t.isIntersecting);
			},
			onPause: () => {
				r.value = !1;
			},
			/* v8 ignore next -- defensive nullish coalesce: entries always populated when shouldStop fires */
			shouldStop: (e) => e.at(-1)?.isIntersecting ?? !1,
			immediate: n.immediate ? (e) => [{
				boundingClientRect: e.getBoundingClientRect(),
				intersectionRatio: 0,
				intersectionRect: new DOMRect(0, 0, 0, 0),
				isIntersecting: !1,
				rootBounds: null,
				target: e,
				time: performance.now()
			}] : void 0
		}),
		isIntersecting: O(r)
	};
}
function si(e, t = {}) {
	let n = k(!1), r = k(0), { pause: i, resume: a, stop: o, isActive: s, isPaused: c } = oi(e, (e) => {
		let t = e.at(-1);
		/* v8 ignore next 4 -- defensive: IntersectionObserver always emits at least one entry */
		t && (n.value = t.isIntersecting, r.value = t.intersectionRatio);
	}, {
		immediate: !0,
		...t
	});
	function l() {
		n.value = !1, r.value = 0, i();
	}
	return {
		isIntersecting: O(n),
		intersectionRatio: O(r),
		isActive: s,
		isPaused: c,
		pause: l,
		resume: a,
		stop: o
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/propsFactory.js
function Z(e, t) {
	return (n) => Object.keys(e).reduce((r, i) => {
		let a = Te(e[i]) ? e[i] : { type: e[i] };
		return r[i] = n && i in n ? {
			...a,
			default: n[i]
		} : a, t && !r[i].source && (r[i].source = t), r;
	}, {});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/component.js
var ci = Z({
	class: [
		String,
		Array,
		Object
	],
	style: {
		type: [
			String,
			Array,
			Object
		],
		default: null
	}
}, "component");
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/console.js
function li(e) {
	he(`Vuetify: ${e}`);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/globals.js
var ui = typeof window < "u";
ui && "IntersectionObserver" in window, ui && ("ontouchstart" in window || window.navigator.maxTouchPoints), ui && "EyeDropper" in window;
var di = ui && "matchMedia" in window && be(window.matchMedia), fi = () => di && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
ui && CSS?.supports?.("-webkit-backdrop-filter", "none"), ui && CSS?.supports?.("field-sizing", "content");
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/helpers.js
function Q(e, t = "px") {
	if (Ae(e) || e === "") return;
	let n = Number(e);
	if (isNaN(n)) return String(e);
	if (isFinite(n)) return `${n}${t}`;
}
function pi(e) {
	let t;
	return !!e && typeof e == "object" && ((t = Object.getPrototypeOf(e)) === Object.prototype || !t);
}
Object.freeze({
	enter: 13,
	tab: 9,
	delete: 46,
	esc: 27,
	space: 32,
	up: 38,
	down: 40,
	left: 37,
	right: 39,
	end: 35,
	home: 36,
	del: 46,
	backspace: 8,
	insert: 45,
	pageup: 33,
	pagedown: 34,
	shift: 16
}), Object.freeze({
	enter: "Enter",
	tab: "Tab",
	delete: "Delete",
	esc: "Escape",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	end: "End",
	home: "Home",
	del: "Delete",
	backspace: "Backspace",
	insert: "Insert",
	pageup: "PageUp",
	pagedown: "PageDown",
	shift: "Shift"
});
function mi(e, t) {
	return t.every((t) => Object.hasOwn(e, t));
}
function hi(e, t) {
	let n = {};
	for (let r of t) Object.prototype.hasOwnProperty.call(e, r) && (n[r] = e[r]);
	return n;
}
function gi(e) {
	return Ae(e) ? [] : Array.isArray(e) ? e : [e];
}
function _i(e, t = 0, n = 1) {
	return Math.max(t, Math.min(n, e));
}
function vi(e, t, n = "0") {
	return e + n.repeat(Math.max(0, t - e.length));
}
function yi(e, t = 1) {
	let n = [], r = 0;
	for (; r < e.length;) n.push(e.substr(r, t)), r += t;
	return n;
}
function bi(e = {}, t = {}, n, r) {
	let i = {};
	for (let t in e) i[t] = e[t];
	for (let a in t) {
		let o = t[a];
		if (r && !r(a, o)) continue;
		let s = e[a];
		i[a] = pi(s) && pi(o) ? bi(s, o, n, r) : n && Array.isArray(s) && Array.isArray(o) ? n(s, o) : o;
	}
	return i;
}
function xi(t) {
	return t.map((t) => t.type === e ? xi(t.children) : t).flat();
}
function Si(e = "") {
	if (Si.cache.has(e)) return Si.cache.get(e);
	let t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
	return Si.cache.set(e, t), t;
}
Si.cache = /* @__PURE__ */ new Map();
function Ci(e, t) {
	if (!t || typeof t != "object") return [];
	if (Array.isArray(t)) return t.map((t) => Ci(e, t)).flat(1);
	if (t.suspense) return Ci(e, t.ssContent);
	if (Array.isArray(t.children)) return t.children.map((t) => Ci(e, t)).flat(1);
	if (t.component) {
		if (Object.getOwnPropertyDescriptor(t.component.provides, e)) return [t.component];
		if (t.component.subTree) return Ci(e, t.component.subTree).flat(1);
	}
	return [];
}
function wi(e) {
	let t = a(e), n = {};
	for (let e in t.value) n[e] = A(() => t.value[e]);
	return n;
}
function Ti(e, t) {
	return e.includes(t);
}
function Ei(e, t) {
	return t = "on" + i(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Di(e) {
	return M(e) || xe(e) || ke(e) || typeof e == "bigint";
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/anchor.js
var Oi = ["top", "bottom"], ki = [
	"start",
	"end",
	"left",
	"right"
];
function Ai(e, t) {
	let [n, r] = e.split(" ");
	return r ||= Ti(Oi, n) ? "start" : Ti(ki, n) ? "top" : "center", {
		side: ji(n, t),
		align: ji(r, t)
	};
}
function ji(e, t) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/box.js
var Mi = class {
	constructor(e) {
		if (we(e)) {
			let t = document.body.currentCSSZoom ?? 1, n = 1 + (1 - t) / t, { x: r, y: i, width: a, height: o } = e.getBoundingClientRect();
			this.x = r * n, this.y = i * n, this.width = a * n, this.height = o * n;
		} else this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height;
	}
	get top() {
		return this.y;
	}
	get bottom() {
		return this.y + this.height;
	}
	get left() {
		return this.x;
	}
	get right() {
		return this.x + this.width;
	}
};
function Ni(e) {
	if (Array.isArray(e)) {
		let t = document.body.currentCSSZoom ?? 1, n = 1 + (1 - t) / t;
		return new Mi({
			x: e[0] * n,
			y: e[1] * n,
			width: 0 * n,
			height: 0 * n
		});
	}
	return new Mi(e);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/color/APCA.js
var Pi = 2.4, Fi = .2126729, Ii = .7151522, Li = .072175, Ri = .55, zi = .58, Bi = .57, Vi = .62, Hi = .03, Ui = 1.45, Wi = 5e-4, Gi = 1.25, Ki = 1.25, qi = .078, Ji = 12.82051282051282, Yi = .06, Xi = .001;
function Zi(e, t) {
	let n = (e.r / 255) ** Pi, r = (e.g / 255) ** Pi, i = (e.b / 255) ** Pi, a = (t.r / 255) ** Pi, o = (t.g / 255) ** Pi, s = (t.b / 255) ** Pi, c = n * Fi + r * Ii + i * Li, l = a * Fi + o * Ii + s * Li;
	if (c <= Hi && (c += (Hi - c) ** Ui), l <= Hi && (l += (Hi - l) ** Ui), Math.abs(l - c) < Wi) return 0;
	let u;
	if (l > c) {
		let e = (l ** Ri - c ** zi) * Gi;
		u = e < Xi ? 0 : e < qi ? e - e * Ji * Yi : e - Yi;
	} else {
		let e = (l ** Vi - c ** Bi) * Ki;
		u = e > -.001 ? 0 : e > -.078 ? e - e * Ji * Yi : e + Yi;
	}
	return u * 100;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/colorUtils.js
function Qi(e) {
	return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function $i(e) {
	return Qi(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
var ea = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, ta = {
	rgb: (e, t, n, r) => ({
		r: e,
		g: t,
		b: n,
		a: r
	}),
	rgba: (e, t, n, r) => ({
		r: e,
		g: t,
		b: n,
		a: r
	}),
	hsl: (e, t, n, r) => ia({
		h: e,
		s: t,
		l: n,
		a: r
	}),
	hsla: (e, t, n, r) => ia({
		h: e,
		s: t,
		l: n,
		a: r
	}),
	hsv: (e, t, n, r) => ra({
		h: e,
		s: t,
		v: n,
		a: r
	}),
	hsva: (e, t, n, r) => ra({
		h: e,
		s: t,
		v: n,
		a: r
	})
};
function na(e) {
	if (xe(e)) return (isNaN(e) || e < 0 || e > 0xffffff) && li(`'${e}' is not a valid hex color`), {
		r: (e & 0xff0000) >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
	if (M(e) && ea.test(e)) {
		let { groups: t } = e.match(ea), { fn: n, values: r } = t, i = r.split(/,\s*|\s*\/\s*|\s+/).map((e, t) => e.endsWith("%") || t > 0 && t < 3 && [
			"hsl",
			"hsla",
			"hsv",
			"hsva"
		].includes(n) ? parseFloat(e) / 100 : parseFloat(e));
		return ta[n](...i);
	}
	if (M(e)) {
		let t = e.startsWith("#") ? e.slice(1) : e;
		[3, 4].includes(t.length) ? t = t.split("").map((e) => e + e).join("") : [6, 8].includes(t.length) || li(`'${e}' is not a valid hex(a) color`);
		let n = parseInt(t, 16);
		return (isNaN(n) || n < 0 || n > 0xffffffff) && li(`'${e}' is not a valid hex(a) color`), oa(t);
	}
	if (Te(e)) {
		if (mi(e, [
			"r",
			"g",
			"b"
		])) return e;
		if (mi(e, [
			"h",
			"s",
			"l"
		])) return ra(aa(e));
		if (mi(e, [
			"h",
			"s",
			"v"
		])) return ra(e);
	}
	throw TypeError(`Invalid color: ${Ae(e) ? e : String(e) || e.constructor.name}\nExpected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function ra(e) {
	let { h: t, s: n, v: r, a: i } = e, a = (e) => {
		let i = (e + t / 60) % 6;
		return r - r * n * Math.max(Math.min(i, 4 - i, 1), 0);
	}, o = [
		a(5),
		a(3),
		a(1)
	].map((e) => Math.round(e * 255));
	return {
		r: o[0],
		g: o[1],
		b: o[2],
		a: i
	};
}
function ia(e) {
	return ra(aa(e));
}
function aa(e) {
	let { h: t, s: n, l: r, a: i } = e, a = r + n * Math.min(r, 1 - r);
	return {
		h: t,
		s: a === 0 ? 0 : 2 - 2 * r / a,
		v: a,
		a: i
	};
}
function oa(e) {
	e = sa(e);
	let [t, n, r, i] = yi(e, 2).map((e) => parseInt(e, 16));
	return i = xe(i) ? i / 255 : i, {
		r: t,
		g: n,
		b: r,
		a: i
	};
}
function sa(e) {
	return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((e) => e + e).join("")), e.length !== 6 && (e = vi(vi(e, 6), 8, "F")), e;
}
function ca(e) {
	let t = Math.abs(Zi(na(0), na(e)));
	return Math.abs(Zi(na(0xffffff), na(e))) > Math.min(t, 50);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/getCurrentInstance.js
function la(e, t) {
	let n = h();
	if (!n) throw Error(`[Vuetify] ${e} ${t || "must be called from inside a setup function"}`);
	return n;
}
function ua(e = "composables") {
	let t = la(e).type;
	return Si(t?.aliasName || t?.name);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/injectSelf.js
function da(e, t = la("injectSelf")) {
	let { provides: n } = t;
	if (n && e in n) return n[e];
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/defaults.js
var fa = Symbol.for("vuetify:defaults"), pa = Symbol.for("vuetify:defaults:root");
function ma() {
	let e = v(fa);
	if (!e) throw Error("[Vuetify] Could not find defaults instance");
	return e;
}
function ha(e, t) {
	let n = ma(), r = v(pa, null), i = ae(e), o = a(() => {
		if (j(t?.disabled)) return n.value;
		let e = j(t?.scoped), a = j(t?.reset), o = j(t?.root);
		if (!i.value && !(e || a || o)) return n.value;
		let s = bi(i.value, { prev: n.value });
		if (e) return s;
		if (a || o) {
			let e = Number(a || 1e400), t = M(o) ? s.prev?.[o] : void 0;
			o && r?.value && (s = r.value);
			for (let t = 0; t <= e && s && "prev" in s; t++) s = s.prev;
			return s && t && (s = bi(bi(s, { prev: s }), t)), s;
		}
		return s.prev ? bi(s.prev, s, void 0, (e, t) => t !== void 0) : s;
	});
	return re(fa, o), o;
}
function ga(e, t) {
	return e.props && (e.props[t] !== void 0 || e.props[Si(t)] !== void 0);
}
function _a(e = {}, t, n = ma()) {
	let r = la("useDefaults");
	if (t = t ?? r.type.name ?? r.type.__name, !t) throw Error("[Vuetify] Could not determine component name");
	let i = a(() => n.value?.[e._as ?? t]), o = new Proxy(e, { get(e, t) {
		let a = Reflect.get(e, t);
		if (t === "class" || t === "style") return [i.value?.[t], a].filter((e) => e != null);
		if (ga(r.vnode, t)) return a;
		let o = i.value?.[t];
		if (o !== void 0) return o;
		let s = n.value?.global?.[t];
		return s === void 0 ? a : s;
	} }), s = k();
	_e(() => {
		if (i.value) {
			let e = Object.entries(i.value).filter(([e]) => e.startsWith(e[0].toUpperCase()));
			s.value = e.length ? Object.fromEntries(e) : void 0;
		} else s.value = void 0;
	});
	function c() {
		let e = da(fa, r);
		re(fa, a(() => s.value ? bi(e?.value ?? {}, s.value) : e?.value));
	}
	return {
		props: o,
		provideSubDefaults: c
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/defineComponent.js
function va(e) {
	if (e._setup = e._setup ?? e.setup, !e.name) return li("The component is missing an explicit name, unable to generate default prop value"), e;
	if (e._setup) {
		e.props = Z(e.props ?? {}, e.name)();
		let t = Object.keys(e.props).filter((e) => e !== "class" && e !== "style");
		e.filterProps = function(e) {
			return hi(e, t);
		}, e.props._as = String, e.setup = function(t, n) {
			let r = ma();
			if (!r.value) return e._setup(t, n);
			let { props: i, provideSubDefaults: a } = _a(t, t._as ?? e.name, r), o = e._setup(i, n);
			return a(), o;
		};
	}
	return e;
}
function ya(e = !0) {
	return (t) => (e ? va : p)(t);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/deepEqual.js
function ba(e, t, n, r) {
	if (!n || Di(e) || Di(t)) return;
	let i = n.get(e);
	if (i) i.set(t, r);
	else {
		let i = /* @__PURE__ */ new WeakMap();
		i.set(t, r), n.set(e, i);
	}
}
function xa(e, t, n) {
	if (!n || Di(e) || Di(t)) return null;
	let r = n.get(e)?.get(t);
	if (ke(r)) return r;
	let i = n.get(t)?.get(e);
	return ke(i) ? i : null;
}
function Sa(e, t, n = /* @__PURE__ */ new WeakMap()) {
	if (e === t) return !0;
	if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t)) return !1;
	let r = Object.keys(e);
	return r.length === Object.keys(t).length ? xa(e, t, n) || (ba(e, t, n, !0), r.every((r) => Sa(e[r], t[r], n))) : !1;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/useRender.js
function Ca(e) {
	let t = la("useRender");
	t.render = e;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/toggleScope.js
function wa(e, t) {
	let n;
	function r() {
		n = m(), n.run(() => t.length ? t(() => {
			n?.stop(), r();
		}) : t());
	}
	ge(e, (e) => {
		e && !n ? r() : e || (n?.stop(), n = void 0);
	}, { immediate: !0 }), ee(() => {
		n?.stop();
	});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/proxiedModel.js
function Ta(e, t, n, r = (e) => e, i = (e) => e) {
	let o = la("useProxiedModel"), s = ae(Ce(e[t]) ? n : e[t]), c = Si(t), l = c !== t;
	function u(e) {
		return Object.hasOwn(o.vnode.props ?? {}, e);
	}
	let d = a(l ? () => (e[t], (u(t) || u(c)) && (u(`onUpdate:${t}`) || u(`onUpdate:${c}`))) : () => (e[t], u(t) && u(`onUpdate:${t}`)));
	wa(() => !d.value, () => {
		ge(() => e[t], (e) => {
			s.value = e;
		});
	});
	let f = a({
		get() {
			let n = e[t];
			return r(d.value ? n : s.value);
		},
		set(n) {
			let a = i(n), c = ue(d.value ? e[t] : s.value);
			c !== a && r(c) !== n && (s.value = a, o?.emit(`update:${t}`, a));
		}
	});
	return Object.defineProperty(f, "externalValue", { get: () => d.value ? e[t] : s.value }), f;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/locale.js
var Ea = Symbol.for("vuetify:locale");
function Da() {
	let e = v(Ea);
	if (!e) throw Error("[Vuetify] Could not find injected rtl instance");
	return {
		isRtl: e.isRtl,
		rtlClasses: e.rtlClasses
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/theme.js
var Oa = Symbol.for("vuetify:theme"), ka = Z({ theme: String }, "theme");
function Aa(e) {
	la("provideTheme");
	let t = v(Oa, null);
	if (!t) throw Error("Could not find Vuetify theme injection");
	let n = A(() => e.theme ?? t.name.value), r = A(() => t.computedThemes.value[n.value]), i = A(() => t.isDisabled ? void 0 : `${t.prefix}theme--${n.value}`), a = {
		...t,
		name: n,
		current: r,
		themeClasses: i
	};
	return re(Oa, a), a;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/tag.js
var ja = Z({ tag: {
	type: [
		String,
		Object,
		Function
	],
	default: "div"
} }, "tag"), Ma = Z({
	disabled: Boolean,
	group: Boolean,
	hideOnLeave: Boolean,
	leaveAbsolute: Boolean,
	mode: String,
	origin: String
}, "transition");
function $(e, t, i) {
	return ya()({
		name: e,
		props: Ma({
			mode: i,
			origin: t
		}),
		setup(t, { slots: i }) {
			let a = {
				onBeforeEnter(e) {
					t.origin && (e.style.transformOrigin = t.origin);
				},
				onLeave(e) {
					if (t.leaveAbsolute) {
						let { offsetTop: t, offsetLeft: n, offsetWidth: r, offsetHeight: i } = e;
						e._transitionInitialStyles = {
							position: e.style.position,
							top: e.style.top,
							left: e.style.left,
							width: e.style.width,
							height: e.style.height
						}, e.style.position = "absolute", e.style.top = `${t}px`, e.style.left = `${n}px`, e.style.width = `${r}px`, e.style.height = `${i}px`;
					}
					t.hideOnLeave && e.style.setProperty("display", "none", "important");
				},
				onAfterLeave(e) {
					if (t.leaveAbsolute && e?._transitionInitialStyles) {
						let { position: t, top: n, left: r, width: i, height: a } = e._transitionInitialStyles;
						delete e._transitionInitialStyles, e.style.position = t || "", e.style.top = n || "", e.style.left = r || "", e.style.width = i || "", e.style.height = a || "";
					}
				}
			};
			return () => {
				let o = t.group ? r : n;
				return g(o, {
					name: t.disabled ? "" : e,
					css: !t.disabled,
					...t.group ? void 0 : { mode: t.mode },
					...t.disabled ? {} : a
				}, i.default);
			};
		}
	});
}
function Na(e, t, i = "in-out") {
	return ya()({
		name: e,
		props: {
			mode: {
				type: String,
				default: i
			},
			disabled: {
				type: Boolean,
				default: fi()
			},
			group: Boolean,
			hideOnLeave: Boolean
		},
		setup(i, { slots: a }) {
			let o = i.group ? r : n;
			return () => g(o, {
				name: i.disabled ? "" : e,
				css: !i.disabled,
				...i.disabled ? {} : {
					...t,
					onLeave: (e) => {
						i.hideOnLeave ? e.style.setProperty("display", "none", "important") : t.onLeave?.(e);
					}
				}
			}, a.default);
		}
	});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/transitions/expand-transition.js
function Pa(e = "", t = "y") {
	return {
		onBeforeEnter(e) {
			e._parent = e.parentNode, e._initialStyle = {
				transition: e.style.transition,
				overflow: e.style.overflow,
				width: e.style.width,
				height: e.style.height
			};
		},
		onEnter(n) {
			let r = n._initialStyle;
			if (!r) return;
			n.style.setProperty("transition", "none", "important"), n.style.overflow = "hidden";
			let i = `${n.offsetWidth}px`, a = `${n.offsetHeight}px`;
			["x", "both"].includes(t) && (n.style.width = "0"), ["y", "both"].includes(t) && (n.style.height = "0"), n.offsetHeight, n.style.transition = r.transition, e && n._parent && n._parent.classList.add(e), requestAnimationFrame(() => {
				["x", "both"].includes(t) && (n.style.width = i), ["y", "both"].includes(t) && (n.style.height = a);
			});
		},
		onAfterEnter: r,
		onEnterCancelled: r,
		onLeave(e) {
			e._initialStyle = {
				transition: "",
				overflow: e.style.overflow,
				width: e.style.width,
				height: e.style.height
			}, e.style.overflow = "hidden", ["x", "both"].includes(t) && (e.style.width = `${e.offsetWidth}px`), ["y", "both"].includes(t) && (e.style.height = `${e.offsetHeight}px`), e.offsetHeight, requestAnimationFrame(() => {
				["x", "both"].includes(t) && (e.style.width = "0"), ["y", "both"].includes(t) && (e.style.height = "0");
			});
		},
		onAfterLeave: n,
		onLeaveCancelled: n
	};
	function n(t) {
		e && t._parent && t._parent.classList.remove(e), r(t);
	}
	function r(e) {
		if (!e._initialStyle) return;
		let { width: n, height: r } = e._initialStyle;
		e.style.overflow = e._initialStyle.overflow, n != null && ["x", "both"].includes(t) && (e.style.width = n), r != null && ["y", "both"].includes(t) && (e.style.height = r), delete e._initialStyle;
	}
}
$("fab-transition", "center center", "out-in"), $("dialog-bottom-transition"), $("dialog-top-transition"), $("fade-transition"), $("scale-transition"), $("scroll-x-transition"), $("scroll-x-reverse-transition"), $("scroll-y-transition"), $("scroll-y-reverse-transition"), $("slide-x-transition"), $("slide-x-reverse-transition"), $("slide-y-transition"), $("slide-y-reverse-transition");
var Fa = Na("expand-transition", Pa());
Na("expand-x-transition", Pa("", "x")), Na("expand-both-transition", Pa("", "both"));
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VDefaultsProvider/VDefaultsProvider.js
var Ia = Z({
	defaults: Object,
	disabled: Boolean,
	reset: [Number, String],
	root: [Boolean, String],
	scoped: Boolean
}, "VDefaultsProvider"), La = ya(!1)({
	name: "VDefaultsProvider",
	props: Ia(),
	setup(e, { slots: t }) {
		let { defaults: n, disabled: r, reset: i, root: a, scoped: o } = de(e);
		return ha(n, {
			reset: i,
			root: a,
			scoped: o,
			disabled: r
		}), () => t.default?.();
	}
}), Ra = Z({
	height: [Number, String],
	maxHeight: [Number, String],
	maxWidth: [Number, String],
	minHeight: [Number, String],
	minWidth: [Number, String],
	width: [Number, String]
}, "dimension");
function za(e) {
	return { dimensionStyles: a(() => {
		let t = {}, n = Q(e.height), r = Q(e.maxHeight), i = Q(e.maxWidth), a = Q(e.minHeight), o = Q(e.minWidth), s = Q(e.width);
		return n && (t.height = n), r && (t.maxHeight = r), i && (t.maxWidth = i), a && (t.minHeight = a), o && (t.minWidth = o), s && (t.width = s), t;
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/color.js
function Ba(e) {
	return wi(() => {
		let { class: t, style: n } = Ua(e);
		return {
			colorClasses: t,
			colorStyles: n
		};
	});
}
function Va(e) {
	let { colorClasses: t, colorStyles: n } = Ba(() => ({ text: fe(e) }));
	return {
		textColorClasses: t,
		textColorStyles: n
	};
}
function Ha(e) {
	return {
		text: M(e.text) ? e.text.replace(/^text-/, "") : e.text,
		background: M(e.background) ? e.background.replace(/^bg-/, "") : e.background
	};
}
function Ua(e) {
	let t = Ha(fe(e)), n = [], r = {};
	if (t.background) {
		if (Qi(t.background)) {
			if (r.backgroundColor = t.background, !t.text && $i(t.background)) {
				let e = na(t.background);
				xe(e.a) && e.a !== 1 || n.push(ca(e) ? "v-theme-on-dark" : "v-theme-on-light");
			}
		} else n.push(`bg-${t.background}`);
	}
	return t.text && (Qi(t.text) ? (r.color = t.text, r.caretColor = t.text) : n.push(`text-${t.text}`)), {
		class: n,
		style: r
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/rounded.js
var Wa = /^-?\d*\.?\d+([a-z%]{0,4})$/i;
function Ga(e) {
	return String(e).trim().split(/\s+/);
}
function Ka(e) {
	return e.toLowerCase().match(Wa)?.at(1)?.startsWith("x") === !1;
}
function qa(e) {
	return typeof e == "string" && !!e && (e.includes("(") || Ga(e).every(Ka));
}
var Ja = Z({
	rounded: {
		type: [
			Boolean,
			Number,
			String
		],
		default: void 0
	},
	tile: Boolean
}, "rounded");
function Ya(e, t = ua()) {
	return {
		roundedClasses: a(() => {
			let n = y(e) ? e.value : e.rounded, r = !y(e) && e.tile, i = [];
			if (r || n === !1 || String(n) === "0") i.push("rounded-0");
			else if (n === !0 || n === "") i.push(`${t}--rounded`);
			else if (M(n) && !qa(n)) for (let e of Ga(n)) i.push(`rounded-${e}`);
			return i;
		}),
		roundedStyles: a(() => {
			let t = y(e) ? e.value : e.rounded;
			return (!qa(t) || String(t) === "0") && (typeof t != "number" || t === 0) ? {} : { borderRadius: Q(t) };
		})
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/border.js
var Xa = Z({ border: [
	Boolean,
	Number,
	String
] }, "border");
function Za(e, t = ua()) {
	return { borderClasses: a(() => {
		let n = e.border;
		return n === !0 || n === "" ? `${t}--border` : M(n) || n === 0 ? String(n).split(" ").map((e) => `border-${e}`) : [];
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/elevation.js
var Qa = Z({
	elevation: {
		type: [Number, String],
		validator: (e) => parseInt(e) >= 0
	},
	hoverElevation: {
		type: [Number, String],
		validator: (e) => parseInt(e) >= 0
	}
}, "elevation");
function $a(e) {
	return { elevationClasses: A(() => {
		let t = y(e) ? e.value : e.elevation, n = y(e) ? null : e.hoverElevation;
		return [...Ae(t) ? [] : [`elevation-${parseInt(t)}`], ...Ae(n) ? [] : [`hover-elevation-${parseInt(n)}`]];
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/location.js
var eo = {
	center: "center",
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, to = Z({ location: String }, "location");
function no(e, t = !1, n) {
	let { isRtl: r } = Da();
	return { locationStyles: a(() => {
		if (!e.location) return {};
		let { side: i, align: a } = Ai(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, r.value);
		function o(e) {
			return n ? n(e) : 0;
		}
		let s = {};
		return i !== "center" && (t ? s[eo[i]] = `calc(100% - ${o(i)}px)` : s[i] = 0), a === "center" ? (i === "center" ? s.top = s.left = "50%" : s[{
			top: "left",
			bottom: "left",
			left: "top",
			right: "top"
		}[i]] = "50%", s.transform = {
			top: "translateX(-50%)",
			bottom: "translateX(-50%)",
			left: "translateY(-50%)",
			right: "translateY(-50%)",
			center: "translate(-50%, -50%)"
		}[i]) : t ? s[eo[a]] = `calc(100% - ${o(a)}px)` : s[a] = 0, s;
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/density.js
var ro = [
	null,
	"default",
	"comfortable",
	"compact"
], io = Z({ density: {
	type: String,
	default: "default",
	validator: (e) => ro.includes(e)
} }, "density");
function ao(e, t = ua()) {
	return { densityClasses: A(() => `${t}--density-${e.density}`) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/size.js
var oo = [
	"x-small",
	"small",
	"default",
	"large",
	"x-large"
], so = Z({ size: {
	type: [String, Number],
	default: "default"
} }, "size");
function co(e, t = ua()) {
	return wi(() => {
		let n = e.size, r, i;
		return Ti(oo, n) ? r = `${t}--size-${n}` : n && (i = {
			width: Q(n),
			height: Q(n)
		}), {
			sizeClasses: r,
			sizeStyles: i
		};
	});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/variant.js
var lo = [
	"elevated",
	"flat",
	"tonal",
	"outlined",
	"text",
	"plain"
];
function uo(t, n) {
	return l(e, null, [t && l("span", {
		key: "overlay",
		class: C(`${n}__overlay`)
	}, null), l("span", {
		key: "underlay",
		class: C(`${n}__underlay`)
	}, null)]);
}
var fo = Z({
	color: String,
	variant: {
		type: String,
		default: "elevated",
		validator: (e) => lo.includes(e)
	}
}, "variant");
function po(e, t = ua()) {
	let n = A(() => {
		let { variant: n } = fe(e);
		return `${t}--variant-${n}`;
	}), { colorClasses: r, colorStyles: i } = Ba(() => {
		let { variant: t, color: n } = fe(e);
		return { [["elevated", "flat"].includes(t) ? "background" : "text"]: n };
	});
	return {
		colorClasses: r,
		colorStyles: i,
		variantClasses: n
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VBtnGroup/VBtnGroup.js
var mo = Z({
	baseColor: String,
	connected: Boolean,
	divided: Boolean,
	direction: {
		type: String,
		default: "horizontal"
	},
	...Xa(),
	...ci(),
	...io(),
	...Qa(),
	...Ja(),
	...so({ size: void 0 }),
	...ja(),
	...ka(),
	...fo()
}, "VBtnGroup"), ho = ya()({
	name: "VBtnGroup",
	props: mo(),
	setup(e, { slots: t }) {
		let { themeClasses: n } = Aa(e), { densityClasses: r } = ao(e), { borderClasses: i } = Za(e), { elevationClasses: a } = $a(e), { roundedClasses: o, roundedStyles: s } = Ya(e);
		ha({ VBtn: {
			height: A(() => e.direction === "horizontal" && e.size == null ? "auto" : null),
			baseColor: A(() => e.baseColor),
			color: A(() => e.color),
			density: A(() => e.density),
			flat: !0,
			size: A(() => e.size),
			variant: A(() => e.variant)
		} }), Ca(() => f(e.tag, {
			class: C([
				"v-btn-group",
				`v-btn-group--${e.direction}`,
				{
					"v-btn-group--connected": e.connected,
					"v-btn-group--divided": e.divided,
					"v-btn-group--has-size": e.size != null
				},
				`v-btn-group--size-${e.size ?? "default"}`,
				n.value,
				i.value,
				r.value,
				a.value,
				o.value,
				e.class
			]),
			style: w([s.value, e.style])
		}, t));
	}
}), go = Z({
	modelValue: {
		type: null,
		default: void 0
	},
	multiple: Boolean,
	mandatory: [Boolean, String],
	max: Number,
	selectedClass: String,
	disabled: Boolean
}, "group"), _o = Z({
	value: null,
	disabled: Boolean,
	selectedClass: String
}, "group-item");
function vo(e, t, n = !0) {
	let r = la("useGroupItem");
	if (!r) throw Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
	let i = pe();
	re(Symbol.for(`${t.description}:id`), i);
	let o = v(t, null);
	if (!o) {
		if (!n) return o;
		throw Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
	}
	let s = A(() => e.value), c = a(() => !!(o.disabled.value || e.disabled));
	function l() {
		o?.register({
			id: i,
			value: s,
			disabled: c
		}, r);
	}
	function u() {
		o?.unregister(i);
	}
	l(), T(() => u());
	let d = a(() => o.isSelected(i)), f = a(() => o.items.value[0].id === i), p = a(() => o.items.value[o.items.value.length - 1].id === i), m = a(() => d.value && [o.selectedClass.value, e.selectedClass]);
	return ge(d, (e) => {
		r.emit("group:selected", { value: e });
	}, { flush: "sync" }), {
		id: i,
		isSelected: d,
		isFirst: f,
		isLast: p,
		toggle: () => o.select(i, !d.value),
		select: (e) => o.select(i, e),
		selectedClass: m,
		value: s,
		disabled: c,
		group: o,
		register: l,
		unregister: u
	};
}
function yo(e, t) {
	let n = !1, r = ie([]), i = Ta(e, "modelValue", [], (e) => Ce(e) ? [] : xo(r, De(e) ? [null] : gi(e)), (t) => {
		let n = So(r, t);
		return e.multiple ? n : n[0];
	}), a = la("useGroup");
	function o(e, n) {
		let i = e, o = Ci(Symbol.for(`${t.description}:id`), a?.vnode).indexOf(n);
		Ce(j(i.value)) && (i.value = o, i.useIndexAsValue = !0), o > -1 ? r.splice(o, 0, i) : r.push(i);
	}
	function s(e) {
		if (n) return;
		c();
		let t = r.findIndex((t) => t.id === e);
		r.splice(t, 1);
	}
	function c() {
		let t = r.find((e) => !e.disabled);
		t && e.mandatory === "force" && !i.value.length && (i.value = [t.id]);
	}
	E(() => {
		c();
	}), T(() => {
		n = !0;
	}), ne(() => {
		for (let e = 0; e < r.length; e++) r[e].useIndexAsValue && (r[e].value = e);
	});
	function l(t, n) {
		let a = r.find((e) => e.id === t);
		if (!(n && a?.disabled)) {
			if (e.multiple) {
				let r = i.value.slice(), a = r.findIndex((e) => e === t), o = ~a;
				if (n ??= !o, o && e.mandatory && r.length <= 1 || !o && xe(e.max) && r.length + 1 > e.max) return;
				a < 0 && n ? r.push(t) : a >= 0 && !n && r.splice(a, 1), i.value = r;
			} else {
				let r = i.value.includes(t);
				if (e.mandatory && r || !r && !n) return;
				i.value = n ?? !r ? [t] : [];
			}
		}
	}
	function u(t) {
		if (e.multiple && li("This method is not supported when using \"multiple\" prop"), i.value.length) {
			let e = i.value[0], n = r.findIndex((t) => t.id === e), a = (n + t) % r.length, o = r[a];
			for (; o.disabled && a !== n;) a = (a + t) % r.length, o = r[a];
			if (o.disabled) return;
			i.value = [r[a].id];
		} else {
			let e = r.find((e) => !e.disabled);
			e && (i.value = [e.id]);
		}
	}
	let d = {
		register: o,
		unregister: s,
		selected: i,
		select: l,
		disabled: A(() => e.disabled),
		prev: () => u(r.length - 1),
		next: () => u(1),
		isSelected: (e) => i.value.includes(e),
		selectedClass: A(() => e.selectedClass),
		items: A(() => r),
		getItemIndex: (e) => bo(r, e)
	};
	return re(t, d), d;
}
function bo(e, t) {
	let n = xo(e, [t]);
	return n.length ? e.findIndex((e) => e.id === n[0]) : -1;
}
function xo(e, t) {
	let n = [];
	return t.forEach((t) => {
		let r = e.find((e) => Sa(t, e.value)), i = e[t];
		Ce(r?.value) ? i?.useIndexAsValue && n.push(i.id) : n.push(r.id);
	}), n;
}
function So(e, t) {
	let n = [];
	return t.forEach((t) => {
		let r = e.findIndex((e) => e.id === t);
		if (~r) {
			let t = e[r];
			n.push(Ce(t.value) ? r : t.value);
		}
	}), n;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VBtnToggle/VBtnToggle.js
var Co = Symbol.for("vuetify:v-btn-toggle"), wo = Z({
	...mo(),
	...go()
}, "VBtnToggle");
ya()({
	name: "VBtnToggle",
	props: wo(),
	emits: { "update:modelValue": (e) => !0 },
	setup(e, { slots: t }) {
		let { isSelected: n, next: r, prev: i, select: a, selected: o } = yo(e, Co);
		return Ca(() => {
			let s = ho.filterProps(e);
			return f(ho, x({ class: [
				"v-btn-toggle",
				{ "v-btn-toggle--has-color": !!e.color },
				e.class
			] }, s, { style: e.style }), { default: () => [t.default?.({
				isSelected: n,
				next: r,
				prev: i,
				select: a,
				selected: o
			})] });
		}), {
			next: r,
			prev: i,
			select: a
		};
	}
});
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/icons.js
var To = [
	String,
	Function,
	Object,
	Array
], Eo = Symbol.for("vuetify:icons"), Do = Z({
	icon: { type: To },
	tag: {
		type: [
			String,
			Object,
			Function
		],
		required: !0
	}
}, "icon"), Oo = ya()({
	name: "VComponentIcon",
	props: Do(),
	setup(e, { slots: t }) {
		return () => {
			let n = e.icon;
			return f(e.tag, null, { default: () => [e.icon ? f(n, null, null) : t.default?.()] });
		};
	}
}), ko = va({
	name: "VSvgIcon",
	inheritAttrs: !1,
	props: Do(),
	setup(e, { attrs: t }) {
		return () => f(e.tag, x(t, { style: null }), { default: () => [l("svg", {
			class: "v-icon__svg",
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 24 24",
			role: "img",
			"aria-hidden": "true"
		}, [Array.isArray(e.icon) ? e.icon.map((e) => Array.isArray(e) ? l("path", {
			d: e[0],
			"fill-opacity": e[1]
		}, null) : l("path", { d: e }, null)) : l("path", { d: e.icon }, null)])] });
	}
});
va({
	name: "VLigatureIcon",
	props: Do(),
	setup(e) {
		return () => f(e.tag, null, { default: () => [e.icon] });
	}
}), va({
	name: "VClassIcon",
	props: Do(),
	setup(e) {
		return () => f(e.tag, { class: C(e.icon) }, null);
	}
});
var Ao = (e) => {
	let t = v(Eo);
	if (!t) throw Error("Missing Vuetify Icons provide!");
	return { iconData: a(() => {
		let n = fe(e);
		if (!n) return { component: Oo };
		let r = n;
		if (M(r) && (r = r.trim(), r.startsWith("$") && (r = t.aliases?.[r.slice(1)])), r || li(`Could not find aliased icon "${n}"`), Array.isArray(r)) return {
			component: ko,
			icon: r
		};
		if (!M(r)) return {
			component: Oo,
			icon: r
		};
		let i = Object.keys(t.sets).find((e) => M(r) && r.startsWith(`${e}:`)), a = i ? r.slice(i.length + 1) : r;
		return {
			component: t.sets[i ?? t.defaultSet].component,
			icon: a
		};
	}) };
}, jo = Z({
	color: String,
	disabled: Boolean,
	start: Boolean,
	end: Boolean,
	icon: To,
	opacity: [String, Number],
	...ci(),
	...so(),
	...ja({ tag: "i" }),
	...ka()
}, "VIcon"), Mo = ya()({
	name: "VIcon",
	props: jo(),
	setup(e, { attrs: n, slots: r }) {
		let i = k(), { themeClasses: a } = Aa(e), { iconData: o } = Ao(() => i.value || e.icon), { sizeClasses: s } = co(e), { textColorClasses: c, textColorStyles: l } = Va(() => e.color);
		return Ca(() => {
			let u = r.default?.();
			u && (i.value = xi(u).filter((e) => e.type === t && e.children && M(e.children))[0]?.children);
			let d = !!(n.onClick || n.onClickOnce);
			return f(o.value.component, {
				tag: e.tag,
				icon: o.value.icon,
				class: C([
					"v-icon",
					"notranslate",
					a.value,
					s.value,
					c.value,
					{
						"v-icon--clickable": d,
						"v-icon--disabled": e.disabled,
						"v-icon--start": e.start,
						"v-icon--end": e.end
					},
					e.class
				]),
				style: w([
					{ "--v-icon-opacity": e.opacity },
					s.value ? void 0 : {
						fontSize: Q(e.size),
						height: Q(e.size),
						width: Q(e.size)
					},
					l.value,
					e.style
				]),
				role: d ? "button" : void 0,
				"aria-hidden": !d,
				tabindex: d ? e.disabled ? -1 : 0 : void 0
			}, { default: () => [u] });
		}), {};
	}
});
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VProgressLinear/waves.js
function No(e) {
	return Math.round(e * 1e3) / 1e3;
}
function Po(e) {
	return e > 10 && e < 95;
}
function Fo(e, t, n, r) {
	let i = r * 4, a = 2 * Math.PI / i;
	function o(i) {
		let o = i * a, s = Math.cos(o), c = Math.sin(o), l = t + n * Math.sin(r * o), u = n * r * Math.cos(r * o);
		return {
			x: e + l * s,
			y: e + l * c,
			dx: (u * s - l * c) * a / 3,
			dy: (u * c + l * s) * a / 3
		};
	}
	let s = o(0);
	return `M ${No(s.x)} ${No(s.y)}` + Ee(i + 4).map((e) => {
		let t = o(e), n = o(e + 1);
		return ` C ${No(t.x + t.dx)} ${No(t.y + t.dy)} ${No(n.x - n.dx)} ${No(n.y - n.dy)} ${No(n.x)} ${No(n.y)}`;
	}).join("");
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/reveal.js
var Io = Z({ reveal: {
	type: [Boolean, Object],
	default: !1
} }, "reveal");
function Lo(e) {
	let t = A(() => Te(e.reveal) ? Math.max(0, Number(e.reveal.duration ?? 900)) : 900), n = k(e.reveal ? "initial" : "disabled");
	return E(async () => {
		e.reveal && (n.value = "initial", await new Promise((e) => requestAnimationFrame(e)), n.value = "pending", await new Promise((e) => setTimeout(e, t.value)), n.value = "done");
	}), {
		duration: t,
		state: n
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VProgressCircular/VProgressCircular.js
var Ro = 1.6, zo = 15, Bo = 4, Vo = Z({
	bgColor: String,
	color: String,
	indeterminate: [Boolean, String],
	rounded: Boolean,
	modelValue: {
		type: [Number, String],
		default: 0
	},
	rotate: {
		type: [Number, String],
		default: 0
	},
	shape: {
		type: String,
		default: "flat",
		validator: (e) => ["flat", "wavy"].includes(e)
	},
	variant: {
		type: String,
		default: void 0,
		validator: (e) => ["split"].includes(e)
	},
	transition: {
		type: [Boolean, Object],
		default: void 0
	},
	width: {
		type: [Number, String],
		default: 4
	},
	...ci(),
	...Io(),
	...so(),
	...ja({ tag: "div" }),
	...ka()
}, "VProgressCircular"), Ho = ya()({
	name: "VProgressCircular",
	props: Vo(),
	setup(t, { slots: n }) {
		let r = 2 * Math.PI * 20, i = k(), { themeClasses: o } = Aa(t), { sizeClasses: s, sizeStyles: c } = co(t), { textColorClasses: u, textColorStyles: d } = Va(() => t.color), { textColorClasses: p, textColorStyles: m } = Va(() => t.bgColor), { width: h } = ai(i), { isIntersecting: g } = si(i), { state: _, duration: v } = Lo(t), y = A(() => _.value === "initial" ? 0 : _i(parseFloat(t.modelValue), 0, 100)), b = A(() => Number(t.width)), x = A(() => t.transition === !1 ? void 0 : Q(Te(t.transition) ? t.transition.duration : void 0, "ms")), S = A(() => c.value ? Number(t.size) : h.value ? h.value : Math.max(b.value, 32)), T = A(() => 20 / (1 - b.value / S.value) * 2), E = A(() => b.value / S.value * T.value), ee = A(() => {
			let e = (100 - y.value) / 100 * r;
			return t.rounded && y.value > 0 && y.value < 100 ? Q(Math.min(r - .01, e + E.value)) : Q(e);
		}), te = a(() => {
			let e = Number(t.rotate);
			return t.rounded ? e + E.value / 2 / r * 360 : e;
		}), ne = A(() => t.shape === "wavy"), D = a(() => {
			if (t.variant !== "split" && !ne.value) return;
			let e = T.value / S.value, n = ne.value && (t.indeterminate || Po(y.value)) ? Ro * e : 0, i = Math.max(3, Math.floor(r / (zo * e))), a = T.value / 2, o = "A 20 20 0 1 1", s = t.rounded || ne.value;
			return {
				waves: i,
				linecap: s ? "round" : "butt",
				gap: (Bo * e + (s ? E.value : 0)) / r * 100,
				track: `M ${a + 20} ${a}` + ` ${o} ${a - 20} ${a} ${o} ${a + 20} ${a}`.repeat(2),
				wave: Fo(a, 20 - n, n, i)
			};
		});
		return Ca(() => f(t.tag, {
			ref: i,
			class: C([
				"v-progress-circular",
				{
					"v-progress-circular--indeterminate": !!t.indeterminate,
					"v-progress-circular--visible": g.value,
					"v-progress-circular--variant-split": t.variant === "split",
					"v-progress-circular--shape-wavy": ne.value,
					"v-progress-circular--disable-shrink": t.indeterminate && (t.indeterminate === "disable-shrink" || fi()),
					"v-progress-circular--revealing": ["initial", "pending"].includes(_.value),
					"v-progress-circular--no-transition": t.transition === !1
				},
				o.value,
				s.value,
				u.value,
				t.class
			]),
			style: w([
				c.value,
				d.value,
				{
					"--v-progress-reveal-duration": `${v.value}ms`,
					"--v-progress-circular-transition-duration": x.value
				},
				t.style
			]),
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "100",
			"aria-valuenow": t.indeterminate ? void 0 : y.value
		}, { default: () => [l("svg", {
			style: { transform: `rotate(calc(-90deg + ${te.value}deg))` },
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${T.value} ${T.value}`
		}, [D.value ? l("g", {
			class: "v-progress-circular__split",
			style: {
				"--v-progress-circular-value": y.value,
				"--v-progress-circular-stroke": Q(E.value),
				"--v-progress-circular-waves": D.value.waves,
				"--v-progress-circular-gap": D.value.gap
			}
		}, [l("path", {
			class: C([
				"v-progress-circular__underlay",
				"v-progress-circular__track",
				p.value
			]),
			style: w(m.value),
			d: D.value.track,
			pathLength: "200",
			"stroke-linecap": D.value.linecap
		}, null), l("path", {
			class: "v-progress-circular__wave",
			style: { d: `path("${D.value.wave}")` },
			d: D.value.wave,
			pathLength: 100 + 100 / D.value.waves,
			"stroke-linecap": D.value.linecap
		}, null)]) : l(e, null, [l("circle", {
			class: C(["v-progress-circular__underlay", p.value]),
			style: w(m.value),
			fill: "transparent",
			cx: "50%",
			cy: "50%",
			r: 20,
			"stroke-width": E.value,
			"stroke-dasharray": r,
			"stroke-dashoffset": 0
		}, null), l("circle", {
			class: "v-progress-circular__overlay",
			fill: "transparent",
			cx: "50%",
			cy: "50%",
			r: 20,
			"stroke-width": E.value,
			"stroke-dasharray": r,
			"stroke-dashoffset": ee.value,
			"stroke-linecap": t.rounded ? "round" : void 0
		}, null)])]), n.default && l("div", { class: "v-progress-circular__content" }, [n.default({ value: y.value })])] })), {};
	}
}), Uo = Z({ loading: [Boolean, String] }, "loader");
function Wo(e, t = ua()) {
	return { loaderClasses: A(() => ({ [`${t}--loading`]: e.loading })) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/position.js
var Go = [
	"static",
	"relative",
	"fixed",
	"absolute",
	"sticky"
], Ko = Z({ position: {
	type: String,
	validator: /* istanbul ignore next */ (e) => Go.includes(e)
} }, "position");
function qo(e, t = ua()) {
	return { positionClasses: A(() => e.position ? `${t}--${e.position}` : void 0) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/router.js
function Jo() {
	let e = la("useRoute");
	return a(() => e?.proxy?.$route);
}
function Yo(e, t) {
	let n = ce("RouterLink"), r = A(() => !!(e.href || e.to)), i = a(() => r?.value || Ei(t, "click") || Ei(e, "click"));
	if (M(n) || !("useLink" in n)) {
		let t = A(() => e.href);
		return {
			isLink: r,
			isRouterLink: A(() => !1),
			isClickable: i,
			href: t,
			linkProps: ie({ href: t }),
			route: A(() => void 0),
			navigate: A(() => void 0)
		};
	}
	let o = n.useLink({
		to: A(() => e.to || ""),
		replace: A(() => e.replace)
	}), s = a(() => e.to ? o : void 0), c = Jo(), l = a(() => s.value ? c.value && c.value.matched.length === 0 && c.value.name == null ? s.value.isExactActive?.value ?? !1 : e.exact ? c.value ? s.value.isExactActive?.value && Sa(s.value.route.value.query, c.value.query) : s.value.isExactActive?.value ?? !1 : s.value.isActive?.value ?? !1 : !1), u = a(() => e.to ? s.value?.route.value.href : e.href);
	return {
		isLink: r,
		isRouterLink: A(() => !!e.to),
		isClickable: i,
		isActive: l,
		route: A(() => s.value?.route.value),
		navigate: A(() => s.value?.navigate),
		href: u,
		linkProps: ie({
			href: u,
			"aria-current": A(() => l.value ? "page" : void 0),
			"aria-disabled": A(() => e.disabled && r.value ? "true" : void 0),
			tabindex: A(() => e.disabled && r.value ? "-1" : void 0)
		})
	};
}
var Xo = Z({
	href: String,
	replace: Boolean,
	to: [String, Object],
	exact: Boolean
}, "router");
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/selectLink.js
function Zo(e, t) {
	ge(() => e.isActive?.value, (n) => {
		e.isLink.value && ke(n) && t && S(() => {
			t(n);
		});
	}, { immediate: !0 });
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/directives/ripple/index.js
var Qo = Symbol("rippleStop"), $o = 80;
function es(e, t) {
	e.style.transform = t, e.style.webkitTransform = t;
}
function ts(e) {
	return e.constructor.name === "TouchEvent";
}
function ns(e) {
	return e.constructor.name === "KeyboardEvent";
}
var rs = (e, t, n = {}) => {
	let r = 0, i = 0;
	if (!ns(e)) {
		let n = new Mi(t), a = ts(e) ? e.touches[e.touches.length - 1] : e, o = Ni([a.clientX, a.clientY]);
		r = o.x - n.left, i = o.y - n.top;
	}
	let a = 0, o = .3;
	t._ripple?.circle ? (o = .15, a = t.clientWidth / 2, a = n.center ? a : a + Math.sqrt((r - a) ** 2 + (i - a) ** 2) / 4) : a = Math.sqrt(t.clientWidth ** 2 + t.clientHeight ** 2) / 2;
	let s = `${(t.clientWidth - a * 2) / 2}px`, c = `${(t.clientHeight - a * 2) / 2}px`, l = n.center ? s : `${r - a}px`, u = n.center ? c : `${i - a}px`;
	return {
		radius: a,
		scale: o,
		x: l,
		y: u,
		centerX: s,
		centerY: c
	};
}, is = {
	show(e, t, n = {}) {
		if (!t?._ripple?.enabled) return;
		let r = document.createElement("span"), i = document.createElement("span");
		r.appendChild(i), r.className = "v-ripple__container", n.class && (r.className += ` ${n.class}`);
		let { radius: a, scale: o, x: s, y: c, centerX: l, centerY: u } = rs(e, t, n), d = `${a * 2}px`;
		i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(r);
		let f = window.getComputedStyle(t);
		f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), es(i, `translate(${s}, ${c}) scale3d(${o},${o},${o})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), es(i, `translate(${l}, ${u}) scale3d(1,1,1)`);
			});
		});
	},
	hide(e) {
		if (!e?._ripple?.enabled) return;
		let t = e.getElementsByClassName("v-ripple__animation");
		if (t.length === 0) return;
		let n = Array.from(t).findLast((e) => !e.dataset.isHiding);
		if (n) n.dataset.isHiding = "true";
		else return;
		let r = performance.now() - Number(n.dataset.activated), i = Math.max(250 - r, 0);
		setTimeout(() => {
			n.classList.remove("v-ripple__animation--in"), n.classList.add("v-ripple__animation--out"), setTimeout(() => {
				e.getElementsByClassName("v-ripple__animation").length === 1 && e.dataset.previousPosition && (e.style.position = e.dataset.previousPosition, delete e.dataset.previousPosition), n.parentNode?.parentNode === e && e.removeChild(n.parentNode);
			}, 300);
		}, i);
	}
};
function as(e) {
	return e === void 0 || !!e;
}
function os(e) {
	let t = {}, n = e.currentTarget;
	if (!(!n?._ripple || n._ripple.touched || e[Qo])) {
		if (e[Qo] = !0, ts(e)) n._ripple.touched = !0, n._ripple.isTouch = !0;
		else if (n._ripple.isTouch) return;
		if (t.center = n._ripple.centered || ns(e), n._ripple.class && (t.class = n._ripple.class), ts(e)) {
			if (n._ripple.showTimerCommit) return;
			n._ripple.showTimerCommit = () => {
				is.show(e, n, t);
			}, n._ripple.showTimer = window.setTimeout(() => {
				n?._ripple?.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
			}, $o);
		} else is.show(e, n, t);
	}
}
function ss(e) {
	e[Qo] = !0;
}
function cs(e) {
	let t = e.currentTarget;
	t?._ripple && (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit ? (t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
		cs(e);
	})) : (window.setTimeout(() => {
		t._ripple && (t._ripple.touched = !1);
	}), is.hide(t)));
}
function ls(e) {
	let t = e.currentTarget;
	t?._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
var us = !1;
function ds(e, t) {
	!us && t.includes(e.key) && (us = !0, os(e));
}
function fs(e) {
	us = !1, cs(e);
}
function ps(e) {
	us && (us = !1, cs(e));
}
function ms(e, t, n) {
	let { value: r, modifiers: i } = t, a = as(r);
	a || is.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = a, e._ripple.centered = i.center, e._ripple.circle = i.circle;
	let o = Te(r) ? r : {};
	o.class && (e._ripple.class = o.class);
	let s = o.keys ?? ["Enter", "Space"];
	if (e._ripple.keyDownHandler = (e) => ds(e, s), a && !n) {
		if (i.stop) {
			e.addEventListener("touchstart", ss, { passive: !0 }), e.addEventListener("mousedown", ss);
			return;
		}
		e.addEventListener("touchstart", os, { passive: !0 }), e.addEventListener("touchend", cs, { passive: !0 }), e.addEventListener("touchmove", ls, { passive: !0 }), e.addEventListener("touchcancel", cs), e.addEventListener("mousedown", os), e.addEventListener("mouseup", cs), e.addEventListener("mouseleave", cs), e.addEventListener("keydown", e._ripple.keyDownHandler), e.addEventListener("keyup", fs), e.addEventListener("blur", ps), e.addEventListener("dragstart", cs, { passive: !0 });
	} else !a && n && hs(e);
}
function hs(e) {
	e.removeEventListener("touchstart", ss), e.removeEventListener("mousedown", ss), e.removeEventListener("touchstart", os), e.removeEventListener("touchend", cs), e.removeEventListener("touchmove", ls), e.removeEventListener("touchcancel", cs), e.removeEventListener("mousedown", os), e.removeEventListener("mouseup", cs), e.removeEventListener("mouseleave", cs), e._ripple?.keyDownHandler && e.removeEventListener("keydown", e._ripple.keyDownHandler), e.removeEventListener("keyup", fs), e.removeEventListener("blur", ps), e.removeEventListener("dragstart", cs);
}
function gs(e, t) {
	ms(e, t, !1);
}
function _s(e) {
	hs(e), delete e._ripple;
}
function vs(e, t) {
	t.value !== t.oldValue && ms(e, t, as(t.oldValue));
}
var ys = {
	mounted: gs,
	unmounted: _s,
	updated: vs
}, bs = Z({
	active: {
		type: Boolean,
		default: void 0
	},
	activeColor: String,
	baseColor: String,
	symbol: {
		type: null,
		default: Co
	},
	flat: Boolean,
	icon: [
		Boolean,
		String,
		Function,
		Object
	],
	prependIcon: To,
	appendIcon: To,
	block: Boolean,
	readonly: Boolean,
	slim: Boolean,
	stacked: Boolean,
	spaced: String,
	ripple: {
		type: [Boolean, Object],
		default: !0
	},
	text: {
		type: [
			String,
			Number,
			Boolean
		],
		default: void 0
	},
	...Xa(),
	...ci(),
	...io(),
	...Ra(),
	...Qa(),
	..._o(),
	...Uo(),
	...to(),
	...Ko(),
	...Ja(),
	...Xo(),
	...so(),
	...ja({ tag: "button" }),
	...ka(),
	...fo({ variant: "elevated" })
}, "VBtn"), xs = ya()({
	name: "VBtn",
	props: bs(),
	emits: { "group:selected": (e) => !0 },
	setup(e, { attrs: t, slots: n }) {
		let { themeClasses: r } = Aa(e), { borderClasses: i } = Za(e), { densityClasses: o } = ao(e), { dimensionStyles: s } = za(e), { elevationClasses: c } = $a(e), { loaderClasses: u } = Wo(e), { locationStyles: d } = no(e), { positionClasses: p } = qo(e), { roundedClasses: m, roundedStyles: h } = Ya(e), { sizeClasses: g, sizeStyles: _ } = co(e), v = vo(e, e.symbol, !1), y = Yo(e, t), b = a(() => e.active === void 0 ? y.isRouterLink.value ? y.isActive?.value : v?.isSelected.value : e.active), S = A(() => b.value ? e.activeColor ?? e.color : e.color), { colorClasses: C, colorStyles: w, variantClasses: T } = po(a(() => ({
			color: v?.isSelected.value && (!y.isLink.value || y.isActive?.value) || !v || y.isActive?.value ? S.value ?? e.baseColor : e.baseColor,
			variant: e.variant
		}))), E = a(() => v?.disabled.value || e.disabled), ee = A(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), te = a(() => {
			if (e.value !== void 0 && typeof e.value != "symbol") return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
		});
		function ne(e) {
			E.value || y.isLink.value && (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || t.target === "_blank") || (y.isRouterLink.value ? y.navigate.value?.(e) : v?.toggle());
		}
		return Zo(y, v?.select), Ca(() => {
			let t = y.isLink.value ? "a" : e.tag, a = !!(e.prependIcon || n.prepend), S = !!(e.appendIcon || n.append), D = !!(e.icon && e.icon !== !0);
			return ye(f(t, x(y.linkProps, {
				type: t === "a" ? void 0 : "button",
				class: [
					"v-btn",
					v?.selectedClass.value,
					{
						"v-btn--active": b.value,
						"v-btn--block": e.block,
						"v-btn--disabled": E.value,
						"v-btn--elevated": ee.value,
						"v-btn--flat": e.flat,
						"v-btn--icon": !!e.icon,
						"v-btn--loading": e.loading,
						"v-btn--readonly": e.readonly,
						"v-btn--slim": e.slim,
						"v-btn--stacked": e.stacked
					},
					e.spaced ? ["v-btn--spaced", `v-btn--spaced-${e.spaced}`] : [],
					r.value,
					i.value,
					C.value,
					o.value,
					c.value,
					u.value,
					p.value,
					m.value,
					g.value,
					T.value,
					e.class
				],
				style: [
					w.value,
					s.value,
					d.value,
					_.value,
					h.value,
					e.style
				],
				"aria-busy": e.loading ? !0 : void 0,
				disabled: E.value && t !== "a" || void 0,
				tabindex: e.loading || e.readonly ? -1 : void 0,
				onClick: ne,
				value: t === "a" ? void 0 : te.value
			}), { default: () => [
				uo(!0, "v-btn"),
				!e.icon && a && l("span", {
					key: "prepend",
					class: "v-btn__prepend"
				}, [n.prepend ? f(La, {
					key: "prepend-defaults",
					disabled: !e.prependIcon,
					defaults: { VIcon: { icon: e.prependIcon } }
				}, n.prepend) : f(Mo, {
					key: "prepend-icon",
					icon: e.prependIcon
				}, null)]),
				l("span", {
					class: "v-btn__content",
					"data-no-activator": ""
				}, [!n.default && D ? f(Mo, {
					key: "content-icon",
					icon: e.icon
				}, null) : f(La, {
					key: "content-defaults",
					disabled: !D,
					defaults: { VIcon: { icon: e.icon } }
				}, { default: () => [n.default?.() ?? le(e.text)] })]),
				!e.icon && S && l("span", {
					key: "append",
					class: "v-btn__append"
				}, [n.append ? f(La, {
					key: "append-defaults",
					disabled: !e.appendIcon,
					defaults: { VIcon: { icon: e.appendIcon } }
				}, n.append) : f(Mo, {
					key: "append-icon",
					icon: e.appendIcon
				}, null)]),
				!!e.loading && l("span", {
					key: "loader",
					class: "v-btn__loader"
				}, [n.loader?.() ?? f(Ho, {
					color: ke(e.loading) ? void 0 : e.loading,
					indeterminate: !0,
					width: "2"
				}, null)])
			] }), [[
				ys,
				!E.value && e.ripple,
				"",
				{ center: !!e.icon }
			]]);
		}), { group: v };
	}
}), Ss = { transform: "rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1))" }, Cs = {
	mdi: {
		size: 24,
		viewbox: "0 0 24 24"
	},
	"simple-icons": {
		size: 24,
		viewbox: "0 0 24 24"
	},
	default: {
		size: 0,
		viewbox: "0 0 0 0"
	}
}, ws = {
	props: {
		type: {
			type: String,
			required: !0
		},
		path: {
			type: [
				String,
				Object,
				Array
			],
			required: !1
		},
		pathString: {
			type: [
				Array,
				String,
				Object
			],
			required: !1
		}
	},
	setup(e) {
		return () => e.type === "fad" ? (console.warn("vue3-icon does not currently support Duotone FontAwesome icons"), g("path")) : Array.isArray(e.path) ? g("g", { style: { fill: "currentcolor" } }, e.path.map((e) => typeof e == "string" ? g("path", { d: e }) : g("path", { ...e }))) : g("path", {
			d: e.pathString,
			style: { fill: "currentcolor" }
		});
	}
}, Ts = {
	name: "icon",
	props: {
		type: {
			type: String,
			default: "mdi"
		},
		faIcon: {
			type: Object,
			default: null
		},
		path: { type: [
			String,
			Object,
			Array
		] },
		size: {
			type: [Number, String],
			default: 24
		},
		viewbox: {
			type: String,
			required: !1
		},
		flip: {
			type: String,
			default: "",
			validator: (e) => [
				"",
				"horizontal",
				"vertical",
				"both"
			].includes(e)
		},
		rotate: {
			type: [Number, String],
			default: 0
		},
		noNamespace: {
			type: Boolean,
			default: !1
		},
		noStyles: {
			type: Boolean,
			default: !1
		},
		noDimensions: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		if (!e.path && !e.faIcon) return console.warn("vue3-icon requires either a 'path' or an 'fa-icon' property"), () => g("div");
		let t = a(() => e.faIcon?.prefix || e.type), n = a(() => parseInt(e.rotate, 10)), r = a(() => Cs[t.value] || Cs.default), i = a(() => parseInt(e.size, 10) || r.value.size), o = a(() => e.faIcon ? `0 0 ${e.faIcon.icon[0]} ${e.faIcon.icon[1]}` : !1), s = a(() => o.value || e.viewbox || r.value.viewbox), c = a(() => {
			if (e.noStyles !== !0) return {
				...Ss,
				"--sx": ["both", "horizontal"].includes(e.flip) ? "-1" : "1",
				"--sy": ["both", "vertical"].includes(e.flip) ? "-1" : "1",
				"--r": isNaN(n.value) ? n.value : n.value + "deg"
			};
		}), l = a(() => e.faIcon ? e.faIcon?.icon[4] : e.type === "simple-icons" && typeof e.path == "object" ? e.path.path : e.path);
		return () => g("svg", {
			xmlns: e.noNamespace === !0 ? void 0 : "http://www.w3.org/2000/svg",
			style: c.value,
			class: ["vue3-icon"],
			width: e.noDimensions === !0 ? void 0 : i.value,
			height: e.noDimensions === !0 ? void 0 : i.value,
			viewBox: s.value
		}, [g(ws, {
			path: e.path,
			type: t.value,
			pathString: l.value
		})]);
	}
};
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/eq.mjs
function Es(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isLength.mjs
function Ds(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function Os(e) {
	return e != null && typeof e != "function" && Ds(e.length);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isSymbol.mjs
function ks(e) {
	return typeof e == "symbol" || e instanceof Symbol;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/baseToString.mjs
function As(e) {
	if (typeof e == "string") return e;
	if (Array.isArray(e)) {
		let t = "";
		for (let n = 0; n < e.length; n++) n > 0 && (t += ","), t += As(e[n]);
		return t;
	}
	if (ks(e)) return e.toString();
	let t = e + "";
	return t === "0" && Object.is(Number(e), -0) ? "-0" : t;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/toString.mjs
function js(e) {
	return e == null ? "" : As(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/toKey.mjs
function Ms(e) {
	var t;
	return typeof e == "string" || typeof e == "symbol" ? e : Object.is(e == null || (t = e.valueOf) == null ? void 0 : t.call(e), -0) ? "-0" : String(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/toPath.mjs
function Ns(e) {
	if (Array.isArray(e)) return e.map(Ms);
	if (typeof e == "symbol") return [e];
	e = js(e);
	let t = [], n = e.length;
	if (n === 0) return t;
	let r = 0, i = "", a = "", o = !1, s = !1, c = /^-?\d+(?:\.\d+)?$/;
	for (e.charCodeAt(0) === 46 && t.push(""); r < n;) {
		let l = e[r];
		if (a) l === "\\" && r + 1 < n ? (r++, i += e[r]) : l === a ? a = "" : i += l;
		else if (o) {
			if (l === "\"" || l === "'") a = l, s = !0;
			else if (l === "]") {
				if (o = !1, !s && i.includes(".") && !c.test(i)) {
					let e = i.split(".");
					for (let n = 0; n < e.length; n++) e[n] !== "" && t.push(e[n]);
				} else t.push(i);
				i = "";
			} else i += l;
		} else if (l === "[") o = !0, s = !1, i &&= (t.push(i), "");
		else if (l === ".") {
			i &&= (t.push(i), "");
			let n = e[r + 1];
			(n === void 0 || n === ".") && t.push("");
		} else i += l;
		r++;
	}
	return i && t.push(i), t;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function Ps(e) {
	return e === "__proto__";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var Fs = Object.prototype.hasOwnProperty;
function Is(e, t) {
	return Fs.call(e, t);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/isDeepKey.mjs
var Ls = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function Rs(e) {
	switch (typeof e) {
		case "number":
		case "symbol": return !1;
		case "string": return e === "" || e.startsWith(".") || e.endsWith(".") ? !1 : Ls.test(e);
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/get.mjs
function zs(e, t, n) {
	if (e == null) return n;
	switch (typeof t) {
		case "string": {
			if (Ps(t)) return n;
			let r = e[t];
			return r === void 0 ? Rs(t) && !Is(e, t) ? zs(e, Ns(t), n) : n : r;
		}
		case "number":
		case "symbol": {
			typeof t == "number" && (t = Ms(t));
			let r = e[t];
			return r === void 0 ? n : r;
		}
		default: {
			if (Array.isArray(t)) return Bs(e, t, n);
			if (t = Object.is(t?.valueOf(), -0) ? "-0" : String(t), Ps(t)) return n;
			let r = e[t];
			return r === void 0 ? n : r;
		}
	}
}
function Bs(e, t, n) {
	if (t.length === 0) return n;
	let r = e;
	for (let e = 0; e < t.length; e++) {
		if (r == null || Ps(t[e])) return n;
		r = r[t[e]];
	}
	return r === void 0 ? n : r;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/property.mjs
function Vs(e) {
	return function(t) {
		return zs(t, e);
	};
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isObject.mjs
function Hs(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function Us(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function Ws(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var Gs = "[object RegExp]", Ks = "[object String]", qs = "[object Number]", Js = "[object Boolean]", Ys = "[object Arguments]", Xs = "[object Symbol]", Zs = "[object Date]", Qs = "[object Map]", $s = "[object Set]", ec = "[object Array]", tc = "[object ArrayBuffer]", nc = "[object Object]", rc = "[object DataView]", ic = "[object Uint8Array]", ac = "[object Uint8ClampedArray]", oc = "[object Uint16Array]", sc = "[object Uint32Array]", cc = "[object Int8Array]", lc = "[object Int16Array]", uc = "[object Int32Array]", dc = "[object Float32Array]", fc = "[object Float64Array]";
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isMatchWith.mjs
function pc(e, t, n) {
	return typeof n == "function" ? mc(e, t, function e(t, r, i, a, o, s) {
		let c = n(t, r, i, a, o, s);
		return c === void 0 ? mc(t, r, e, s, !1) : !!c;
	}, /* @__PURE__ */ new Map(), !0) : pc(e, t, () => void 0);
}
function mc(e, t, n, r, i = !1) {
	if (t === e) return !0;
	switch (typeof t) {
		case "object": return hc(e, t, n, r, i);
		case "function": return Object.keys(t).length > 0 ? mc(e, Object.assign({}, t), n, r, i) : Es(e, t);
		default: return Hs(e) && i ? typeof t != "string" || t === "" : Es(e, t);
	}
}
function hc(e, t, n, r, i = !1) {
	if (t == null) return !0;
	if (Array.isArray(t)) return _c(e, t, n, r);
	if (t instanceof Map) return gc(e, t, n, r);
	if (t instanceof Set) return vc(e, t, n, r);
	let a = Object.keys(t);
	if (e == null) return i && a.length === 0;
	if (i) Us(e) && (e = Object(e));
	else {
		if (Ws(t) === "[object Error]") return Ws(e) === "[object Error]" && e.name === t.name && e.message === t.message;
		let n = Ws(e);
		if (n !== "[object Object]" && n !== "[object Arguments]") return !1;
	}
	if (a.length === 0) return !0;
	if (r?.has(t)) return r.get(t) === e;
	r?.set(t, e);
	try {
		for (let i = 0; i < a.length; i++) {
			let o = a[i];
			if (!(o in e) || t[o] === void 0 && e[o] !== void 0 || t[o] === null && e[o] !== null || !n(e[o], t[o], o, e, t, r)) return !1;
		}
		return !0;
	} finally {
		r?.delete(t);
	}
}
function gc(e, t, n, r) {
	if (t.size === 0) return !0;
	if (!(e instanceof Map)) return !1;
	for (let [i, a] of t.entries()) if (n(e.get(i), a, i, e, t, r) === !1) return !1;
	return !0;
}
function _c(e, t, n, r) {
	if (t.length === 0) return !0;
	if (!Array.isArray(e)) return !1;
	let i = /* @__PURE__ */ new Set();
	for (let a = 0; a < t.length; a++) {
		let o = t[a], s = !1;
		for (let c = 0; c < e.length; c++) {
			if (i.has(c)) continue;
			let l = e[c], u = !1;
			if (n(l, o, a, e, t, r) && (u = !0), u) {
				i.add(c), s = !0;
				break;
			}
		}
		if (!s) return !1;
	}
	return !0;
}
function vc(e, t, n, r) {
	return t.size === 0 || e instanceof Set && _c([...e], [...t], n, r);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isMatch.mjs
function yc(e, t) {
	return pc(e, t, () => void 0);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/_internal/globalThis.mjs
var bc = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function xc(e) {
	return bc.Buffer !== void 0 && bc.Buffer.isBuffer(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
function Sc(e) {
	return xc(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function Cc(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function wc(e) {
	return Cc(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function Tc(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function Ec(e, t) {
	return Dc(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function Dc(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (Us(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Dc(e[a], a, n, r, i);
		return Is(e, "index") && (t.index = e.index), Is(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, Dc(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(Dc(e, void 0, n, r, i));
		}), t;
	}
	if (Sc(e)) return e.subarray();
	if (wc(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Dc(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), Oc(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), Oc(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), Oc(t, e, n, r, i), t;
	}
	let a = Ws(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case qs:
		case Ks:
		case Js: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), Oc(t, e, n, r, i), t;
		}
		case Ys: {
			let t = {};
			return r.set(e, t), Oc(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && kc(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), Oc(t, e, n, r, i), t;
	}
	return e;
}
function Oc(e, t, n, r, i) {
	let a = [...Object.keys(t), ...Tc(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = Dc(t[s], s, n, r, i));
	}
}
function kc(e) {
	switch (e) {
		case Ys:
		case ec:
		case tc:
		case rc:
		case Js:
		case Zs:
		case dc:
		case fc:
		case cc:
		case lc:
		case uc:
		case Qs:
		case qs:
		case nc:
		case Gs:
		case $s:
		case Ks:
		case Xs:
		case ic:
		case ac:
		case oc:
		case sc: return !0;
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function Ac(e) {
	return Ec(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/matches.mjs
function jc(e) {
	return e = Ac(e), (t) => yc(t, e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function Mc(e) {
	return typeof e == "object" && !!e && Ws(e) === "[object Arguments]";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/isIndex.mjs
var Nc = /^(?:0|[1-9]\d*)$/;
function Pc(e, t = 2 ** 53 - 1) {
	switch (typeof e) {
		case "number": return Number.isInteger(e) && e >= 0 && e < t;
		case "symbol": return !1;
		case "string": return Nc.test(e);
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/has.mjs
function Fc(e, t) {
	let n;
	if (n = Array.isArray(t) ? t : typeof t == "string" && Rs(t) && !(t in Object(e)) ? Ns(t) : [t], n.length === 0) return !1;
	let r = e;
	for (let e = 0; e < n.length; e++) {
		let t = Ms(n[e]);
		if ((r == null || !Is(r, t)) && !((Array.isArray(r) || Mc(r)) && Pc(t) && Number(t) < r.length)) return !1;
		r = r[t];
	}
	return !0;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/matchesProperty.mjs
function Ic(e, t) {
	switch (typeof e) {
		case "object":
			Object.is(e?.valueOf(), -0) && (e = "-0");
			break;
		case "number": e = Ms(e);
	}
	return t = Ac(t), function(n) {
		let r = zs(n, e);
		return r === void 0 ? Fc(n, e) : t === void 0 ? r === void 0 : yc(r, t);
	};
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/function/identity.mjs
function Lc(e) {
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/iteratee.mjs
function Rc(e) {
	if (e == null) return Lc;
	switch (typeof e) {
		case "function": return e;
		case "object": return Array.isArray(e) && e.length === 2 ? Ic(e[0], e[1]) : jc(e);
		default: return Vs(e);
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/math/range.mjs
function zc(e, t, n = 1) {
	if (t ?? (t = e, e = 0), !Number.isInteger(n) || n === 0) throw Error("The step value must be a non-zero integer.");
	let r = Math.max(Math.ceil((t - e) / n), 0), i = Array(r);
	for (let t = 0; t < r; t++) i[t] = e + t * n;
	return i;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/array/reduce.mjs
function Bc(e, t = Lc, n) {
	let r = arguments.length >= 3;
	if (!e) return n;
	t = Rc(t);
	let i, a = 0;
	Os(e) ? (i = zc(0, e.length), !r && e.length > 0 && (n = e[0], a += 1)) : (i = Object.keys(e), !r && i.length > 0 && (n = e[i[0]], a += 1));
	for (let r = a; r < i.length; r++) {
		let a = i[r], o = e[a];
		n = t(n, o, a, e);
	}
	return n;
}
// resources/composables/useApiSync.js
var Vc = (e, t) => Bc(e, (e, n, r) => (Re(n, t[r]) || (e[r] = n), e), {}), Hc = (e, t = {}) => {
	let n = t.disableUpdate === !0, r = t.useInertia ?? !1, i = t.router, o = t.reload ?? void 0, s = t.debounce ?? 500, c = t.updateItemRoute, l = t.updateItemMethod, u = t.itemValue, d = ae(!1), f = (e = !0) => d.value = e, p = a(() => Ie(e())), m = ae(), h = a(() => Ie(m.value)), g = Me(null, 4e3), _ = (e) => n ? Promise.resolve() : r ? new Promise((n, r) => {
		i.visit(c, {
			method: l,
			preserveScroll: !0,
			preserveState: !0,
			async: !0,
			showProgress: !1,
			only: o,
			data: e,
			onSuccess() {
				t.onSuccess && typeof t.onSuccess == "function" && t.onSuccess(), n();
			},
			onError(e) {
				g.value = e?.[0], t.onError && typeof t.onError == "function" && t.onError(e), r(e);
			}
		});
	}) : Fe({
		url: c,
		method: l,
		data: e
	}).then((e) => {
		t.onSuccess && typeof t.onSuccess == "function" && t.onSuccess(e.data);
	}).catch((e) => {
		throw g.value = e.response.data.message, t.onError && typeof t.onError == "function" && t.onError(e.response), Error(e);
	});
	ge(p, (e) => {
		m.value = e;
	}, {
		immediate: !0,
		deep: !0
	});
	let v = {}, y = null, b = Le(async () => {
		let e = { ...v };
		v = {};
		try {
			await _(e);
		} catch {
			x(), await S(), m.value = y, await S(), C();
		}
	}, s), { pause: x, resume: C } = Pe(h, (e, t) => {
		if (t !== void 0) {
			let n = Vc(e, t);
			if (Object.keys(n).length === 0) return;
			y = t, v = ze(v, n), v[u] = e[u], b(), d.value && b.flush();
		}
	}, { deep: !0 });
	return {
		data: m,
		error: g,
		update: _,
		setImmediate: f
	};
}, Uc = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Wc = "M9,3H11V5H9V3M13,3H15V5H13V3M9,7H11V9H9V7M13,7H15V9H13V7M9,11H11V13H9V11M13,11H15V13H13V11M9,15H11V17H9V15M13,15H15V17H13V15M9,19H11V21H9V19M13,19H15V21H13V19Z", Gc = { class: "evo-sortable-treeview__item-content" }, Kc = {
	ref: "item",
	class: "evo-sortable-treeview__actions"
}, qc = { class: "evo-sortable-treeview__action-drag" }, Jc = { class: "evo-sortable-treeview__action-title" }, Yc = { class: "evo-sortable-treeview__columns" }, Xc = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeviewItem" }, {
	__name: "_SortableTreeviewItem",
	props: {
		item: {
			type: Object,
			required: !0
		},
		depth: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let t = e, n = v(We), r = a(() => n.config.value.itemTitle), i = a(() => n.config.value.itemValue), u = a(() => n.config.value.itemChildren), p = a(() => n.config.value.itemChildrenCount), { data: m, error: h } = Hc(() => t.item, {
			...n.config.value,
			onSuccess: (e) => {
				n.emit("updated", e);
			},
			onError: (e) => {
				n.emit("error", e);
			},
			useInertia: n.treeProps.value.useInertia,
			router: n.treeProps.value.router ?? He,
			reload: n.treeProps.value.reload ? n.treeProps.value.reload : typeof n.treeProps.value.model == "string" ? [n.treeProps.value.model] : void 0
		}), g = ae([]), _ = a(() => !!(t.item[p.value] > 0 || g.value?.length || Array.isArray(t.item[u.value]) && t.item[u.value]?.length > 0)), y = ae(!1);
		Ne(() => t.item[u.value], g, {
			direction: "ltr",
			transform: { ltr: (e) => e },
			immediate: !0
		});
		let b = a(() => _.value && g.value?.length > 0), x = ae(!1), S = () => {
			if (x.value || b.value) return x.value = !x.value;
			y.value = !0, n.onLoadChildren(t.item).then((e) => {
				g.value = e.data.children ?? [], x.value = !x.value;
			}).finally(() => {
				y.value = !1;
			});
		};
		return (e, n) => (D(), c("li", {
			class: "evo-sortable-treeview__item",
			style: w({ "--evo-depth": t.depth })
		}, [l("div", Gc, [l("div", Kc, [
			l("div", { class: C(["evo-sortable-treeview__action-expand", { "is-expanded": x.value }]) }, [_.value ? (D(), o(j(xs), {
				key: 0,
				icon: "",
				variant: "flat",
				size: "small",
				loading: y.value,
				onClick: S
			}, {
				default: ve(() => [f(j(Ts), {
					class: "evo-sortable-treeview__expand-icon",
					size: "24",
					path: j(Uc),
					rotate: x.value ? 90 : 0
				}, null, 8, ["path", "rotate"])]),
				_: 1
			}, 8, ["loading"])) : s("", !0)], 2),
			l("div", qc, [f(j(xs), {
				variant: "plain",
				size: "small",
				class: "drag-handle cursor-move"
			}, {
				default: ve(() => [f(j(Ts), { path: j(Wc) }, null, 8, ["path"])]),
				_: 1
			})]),
			l("div", Jc, [
				se(e.$slots, "item.prepend-title", { item: t.item }),
				se(e.$slots, "item.title", {
					item: t.item,
					title: t.item[r.value]
				}, () => [d(le(t.item[r.value]), 1)]),
				se(e.$slots, "item.append-title", { item: t.item })
			])
		], 512), l("div", Yc, [se(e.$slots, "item.columns", { item: j(m) })])]), f(j(Ve), { slots: e.$slots }, {
			default: ve(() => [f(Zc, {
				modelValue: g.value,
				"onUpdate:modelValue": n[0] ||= (e) => g.value = e,
				"is-expanded": x.value,
				"is-empty": !_.value,
				depth: t.depth + 1,
				"parent-id": t.item[i.value]
			}, null, 8, [
				"modelValue",
				"is-expanded",
				"is-empty",
				"depth",
				"parent-id"
			])]),
			_: 1
		}, 8, ["slots"])], 4));
	}
}), Zc = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeviewChildren" }, {
	__name: "_SortableTreeviewChildren",
	props: /*@__PURE__*/ b({
		depth: {
			type: Number,
			required: !0
		},
		parentId: {
			type: [String, Number],
			default: null
		},
		isEmpty: {
			type: Boolean,
			default: !1
		},
		isExpanded: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {
			type: Array,
			required: !0
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(t) {
		let n = me(t, "modelValue"), r = t, i = v(We), l = a(() => i.config.value.itemValue), d = a(() => ({
			class: "evo-sortable-treeview__drag-area",
			style: { minHeight: r.isEmpty ? "1px" : "" },
			tag: "ul",
			group: i.group,
			draggable: "li",
			handle: ".drag-handle",
			"onUpdate:modelValue": (e) => i.onSorted(e, r.parentId)
		}));
		return (t, i) => (D(), o(j(Fa), null, {
			default: ve(() => [r.isExpanded || r.isEmpty ? (D(), o(j(jr), x({
				key: 0,
				modelValue: n.value,
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e
			}, d.value), {
				default: ve(() => [(D(!0), c(e, null, oe(n.value, (e) => (D(), o(Xc, {
					key: `${e[l.value]}_item`,
					item: e,
					depth: r.depth
				}, u({ _: 2 }, [oe(t.$slots, (e, n) => ({
					name: n,
					fn: ve((e) => [se(t.$slots, n, x({ ref_for: !0 }, e))])
				}))]), 1032, ["item", "depth"]))), 128))]),
				_: 3
			}, 16, ["modelValue"])) : s("", !0)]),
			_: 3
		}));
	}
}), Qc = {
	key: 0,
	class: "evo-sortable-treeview__header"
}, $c = {
	key: 1,
	class: "evo-sortable-treeview__header--empty"
}, el = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeview" }, {
	__name: "SortableTreeview",
	props: {
		model: {
			type: [String, Object],
			required: !0
		},
		router: {
			type: Object,
			default: () => ({})
		},
		useInertia: {
			type: Boolean,
			default: !1
		},
		reload: {
			type: Array,
			default: null
		}
	},
	emits: [
		"sorted",
		"updated",
		"error"
	],
	setup(t, { emit: n }) {
		let r = pe(), i = n, o = t, s = a(() => typeof o.model == "string" ? Ue().props[o.model] : o.model), l = a(() => s.value?.config ?? {}), u = a(() => s.value?.headers ?? []), d = a(() => s.value?.data ?? s.value), p = ae(d.value);
		ge(d, (e) => {
			p.value = e;
		});
		let m = a(() => ["minmax(min-content, 1fr)", ...u.value.map((e) => e.width ?? "max-content")].join(" "));
		return re(We, {
			group: r,
			config: l,
			treeProps: a(() => Be(o, [
				"itemChildren",
				"itemChildrenCount",
				"itemTitle",
				"itemValue",
				"useInertia",
				"router",
				"reload",
				"model"
			])),
			emit(e, t) {
				i(e, t);
			},
			onSorted: (e, t) => {
				let n = e.map((e) => e[l.value.itemValue]) ?? [];
				return i("sorted", {
					parentId: t,
					ids: n,
					$event: e
				}), Fe({
					url: l.value.updateSortOrderRoute,
					method: l.value.updateSortOrderMethod,
					data: {
						model: s.value.modelClass,
						parent_id: t,
						ids: n
					},
					withCredentials: !0,
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json"
					},
					responseType: "json"
				});
			},
			onLoadChildren: (e) => Fe({
				url: l.value.loadChildrenRoute,
				method: l.value.loadChildrenMethod,
				params: {
					model: s.value.modelClass,
					model_id: e[l.value.itemValue]
				},
				withCredentials: !0
			})
		}), (t, n) => (D(), c("div", {
			ref: "treeview",
			class: "evo-sortable-treeview",
			style: w({ gridTemplateColumns: m.value })
		}, [p.value?.length > 0 ? (D(), c("header", Qc, [se(t.$slots, "header", {}, () => [(D(!0), c(e, null, oe(u.value, (e, t) => (D(), c("div", {
			key: e.value,
			class: "evo-sortable-treeview__header--text",
			style: w({
				gridColumn: t + 2,
				textAlign: e.align ?? "left"
			})
		}, le(e.title), 5))), 128))])])) : (D(), c("header", $c, " No items found ")), f(j(Ve), { slots: t.$slots }, {
			default: ve(() => [f(Zc, {
				modelValue: p.value,
				"onUpdate:modelValue": n[0] ||= (e) => p.value = e,
				depth: 0,
				"is-expanded": ""
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 8, ["slots"])], 4));
	}
});
export { el as EvoSortableTreeview };
