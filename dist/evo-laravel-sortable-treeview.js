import { Fragment as e, Text as t, Transition as n, TransitionGroup as r, capitalize as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, effectScope as m, getCurrentInstance as h, h as g, hasInjectionContext as _, inject as v, isRef as y, mergeModels as b, mergeProps as x, nextTick as S, normalizeClass as C, normalizeStyle as w, onBeforeUnmount as T, onMounted as E, onScopeDispose as D, onUnmounted as ee, onUpdated as te, openBlock as O, provide as ne, reactive as re, ref as ie, renderList as ae, renderSlot as oe, resolveDynamicComponent as se, shallowReadonly as k, shallowRef as A, toDisplayString as ce, toRaw as le, toRef as j, toRefs as ue, toValue as de, unref as M, useId as fe, useModel as pe, useTemplateRef as me, warn as he, watch as ge, watchEffect as _e, withCtx as ve, withDirectives as ye } from "vue";
import { a as be, c as xe, d as Se, f as Ce, i as we, l as Te, m as Ee, o as De, p as Oe, r as ke, s as Ae, t as je, u as N } from "./helpers-CkDhYxG_.js";
import { refAutoReset as Me, syncRef as Ne, useElementSize as Pe, watchPausable as Fe } from "@vueuse/core";
import Ie from "axios";
import { cloneDeep as Le, debounce as Re, isEqual as ze, merge as Be, pick as Ve } from "es-toolkit";
import { ForwardSlots as He } from "@evomark/vue-forward-slots";
import { router as Ue, usePage as We } from "@inertiajs/vue3";
// resources/components/keys.js
var Ge = Symbol.for("sortable-treeview"), Ke = Object.defineProperty, qe = Object.getOwnPropertySymbols, Je = Object.prototype.hasOwnProperty, Ye = Object.prototype.propertyIsEnumerable, Xe = (e, t, n) => t in e ? Ke(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ze = (e, t) => {
	for (var n in t ||= {}) Je.call(t, n) && Xe(e, n, t[n]);
	if (qe) for (var n of qe(t)) Ye.call(t, n) && Xe(e, n, t[n]);
	return e;
}, Qe = (e, t) => {
	var n = {};
	for (var r in e) Je.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && qe) for (var r of qe(e)) t.indexOf(r) < 0 && Ye.call(e, r) && (n[r] = e[r]);
	return n;
}, $e = "[vue-draggable-plus]: ";
function et(e) {
	console.warn($e + e);
}
function tt(e) {
	console.error($e + e);
}
function nt(e, t, n) {
	return n >= 0 && n < e.length && e.splice(n, 0, e.splice(t, 1)[0]), e;
}
function rt(e) {
	return e.replace(/-(\w)/g, (e, t) => t ? t.toUpperCase() : "");
}
function it(e) {
	return Object.keys(e).reduce((t, n) => (e[n] !== void 0 && (t[rt(n)] = e[n]), t), {});
}
function at(e, t) {
	return Array.isArray(e) && e.splice(t, 1), e;
}
function ot(e, t, n) {
	return Array.isArray(e) && e.splice(t, 0, n), e;
}
function st(e) {
	return e === void 0;
}
function ct(e) {
	return typeof e == "string";
}
function lt(e, t, n) {
	let r = e.children[n];
	e.insertBefore(t, r);
}
function ut(e) {
	e.parentNode && e.parentNode.removeChild(e);
}
function dt(e, t = document) {
	let n = null;
	return n = typeof t?.querySelector == "function" ? (t?.querySelector)?.call(t, e) : document.querySelector(e), n || et(`Element not found: ${e}`), n;
}
function ft(e, t, n = null) {
	return function(...r) {
		return e.apply(n, r), t.apply(n, r);
	};
}
function pt(e, t) {
	let n = Ze({}, e);
	return Object.keys(t).forEach((r) => {
		n[r] ? n[r] = ft(e[r], t[r]) : n[r] = t[r];
	}), n;
}
function mt(e) {
	return e instanceof HTMLElement;
}
function ht(e, t) {
	Object.keys(e).forEach((n) => {
		t(n, e[n]);
	});
}
function gt(e) {
	return e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97);
}
var _t = Object.assign;
function vt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function yt(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? vt(Object(n), !0).forEach(function(t) {
			xt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : vt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function bt(e) {
	"@babel/helpers - typeof";
	return bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, bt(e);
}
function xt(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function St() {
	return St = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, St.apply(this, arguments);
}
function Ct(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
	return n;
}
function wt(e, t) {
	if (e == null) return {};
	var n = Ct(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
var Tt = "1.15.2";
function Et(e) {
	if (typeof window < "u" && window.navigator) return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Dt = Et(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Ot = Et(/Edge/i), kt = Et(/firefox/i), At = Et(/safari/i) && !Et(/chrome/i) && !Et(/android/i), jt = Et(/iP(ad|od|hone)/i), Mt = Et(/chrome/i) && Et(/android/i), Nt = {
	capture: !1,
	passive: !1
};
function P(e, t, n) {
	e.addEventListener(t, n, !Dt && Nt);
}
function F(e, t, n) {
	e.removeEventListener(t, n, !Dt && Nt);
}
function Pt(e, t) {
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
function Ft(e) {
	return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function It(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && Pt(e, t) : Pt(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = Ft(e));
	}
	return null;
}
var Lt = /\s+/g;
function I(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(Lt, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(Lt, " "));
}
function L(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function Rt(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = L(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function zt(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function Bt() {
	return document.scrollingElement || document.documentElement;
}
function R(e, t, n, r, i) {
	if (e.getBoundingClientRect || e === window) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== Bt() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (o = 0, s = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !Dt)) do
			if (i && i.getBoundingClientRect && (L(i, "transform") !== "none" || n && L(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(L(i, "border-top-width")), s -= f.left + parseInt(L(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = Rt(i || e), m = p && p.a, h = p && p.d;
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
function Vt(e, t, n) {
	for (var r = qt(e, !0), i = R(e)[t]; r;) {
		var a = R(r)[n], o = void 0;
		if (o = i >= a, !o) return r;
		if (r === Bt()) break;
		r = qt(r, !1);
	}
	return !1;
}
function Ht(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== X.ghost && (r || o[a] !== X.dragged) && It(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function Ut(e, t) {
	for (var n = e.lastElementChild; n && (n === X.ghost || L(n, "display") === "none" || t && !Pt(n, t));) n = n.previousElementSibling;
	return n || null;
}
function Wt(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== X.clone && (!t || Pt(e, t)) && n++;
	return n;
}
function Gt(e) {
	var t = 0, n = 0, r = Bt();
	if (e) do {
		var i = Rt(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function Kt(e, t) {
	for (var n in e) if (e.hasOwnProperty(n)) {
		for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
	}
	return -1;
}
function qt(e, t) {
	if (!e || !e.getBoundingClientRect) return Bt();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = L(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return Bt();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return Bt();
}
function Jt(e, t) {
	if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	return e;
}
function Yt(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
var Xt;
function Zt(e, t) {
	return function() {
		if (!Xt) {
			var n = arguments, r = this;
			n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), Xt = setTimeout(function() {
				Xt = void 0;
			}, t);
		}
	};
}
function Qt() {
	clearTimeout(Xt), Xt = void 0;
}
function $t(e, t, n) {
	e.scrollLeft += t, e.scrollTop += n;
}
function en(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
function tn(e, t, n) {
	var r = {};
	return Array.from(e.children).forEach(function(i) {
		if (It(i, t.draggable, e, !1) && !i.animated && i !== n) {
			var a = R(i);
			r.left = Math.min(r.left ?? 1 / 0, a.left), r.top = Math.min(r.top ?? 1 / 0, a.top), r.right = Math.max(r.right ?? -1 / 0, a.right), r.bottom = Math.max(r.bottom ?? -1 / 0, a.bottom);
		}
	}), r.width = r.right - r.left, r.height = r.bottom - r.top, r.x = r.left, r.y = r.top, r;
}
var z = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function nn() {
	var e = [], t;
	return {
		captureAnimationState: function() {
			e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
				if (L(t, "display") !== "none" && t !== X.ghost) {
					e.push({
						target: t,
						rect: R(t)
					});
					var n = yt({}, e[e.length - 1].rect);
					if (t.thisAnimationDuration) {
						var r = Rt(t, !0);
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
			e.splice(Kt(e, { target: t }), 1);
		},
		animateAll: function(n) {
			var r = this;
			if (!this.options.animation) clearTimeout(t), typeof n == "function" && n();
			else {
				var i = !1, a = 0;
				e.forEach(function(e) {
					var t = 0, n = e.target, o = n.fromRect, s = R(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = Rt(n, !0);
					d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && Yt(c, s) && !Yt(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = an(u, c, l, r.options)), Yt(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
						n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
					}, t), n.thisAnimationDuration = t);
				}), clearTimeout(t), i ? t = setTimeout(function() {
					typeof n == "function" && n();
				}, a) : typeof n == "function" && n(), e = [];
			}
		},
		animate: function(e, t, n, r) {
			if (r) {
				L(e, "transition", ""), L(e, "transform", "");
				var i = Rt(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
				e.animatingX = !!s, e.animatingY = !!c, L(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = rn(e), L(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), L(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
					L(e, "transition", ""), L(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
				}, r);
			}
		}
	};
}
function rn(e) {
	return e.offsetWidth;
}
function an(e, t, n, r) {
	return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
}
var on = [], sn = { initializeByDefault: !0 }, cn = {
	mount: function(e) {
		for (var t in sn) sn.hasOwnProperty(t) && !(t in e) && (e[t] = sn[t]);
		on.forEach(function(t) {
			if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
		}), on.push(e);
	},
	pluginEvent: function(e, t, n) {
		var r = this;
		this.eventCanceled = !1, n.cancel = function() {
			r.eventCanceled = !0;
		};
		var i = e + "Global";
		on.forEach(function(r) {
			t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](yt({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](yt({ sortable: t }, n)));
		});
	},
	initializePlugins: function(e, t, n, r) {
		for (var i in on.forEach(function(r) {
			var i = r.pluginName;
			if (e.options[i] || r.initializeByDefault) {
				var a = new r(e, t, e.options);
				a.sortable = e, a.options = e.options, e[i] = a, St(n, a.defaults);
			}
		}), e.options) if (e.options.hasOwnProperty(i)) {
			var a = this.modifyOption(e, i, e.options[i]);
			a !== void 0 && (e.options[i] = a);
		}
	},
	getEventProperties: function(e, t) {
		var n = {};
		return on.forEach(function(r) {
			typeof r.eventProperties == "function" && St(n, r.eventProperties.call(t[r.pluginName], e));
		}), n;
	},
	modifyOption: function(e, t, n) {
		var r;
		return on.forEach(function(i) {
			e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
		}), r;
	}
};
function ln(e) {
	var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
	if (t ||= n && n[z], t) {
		var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
		window.CustomEvent && !Dt && !Ot ? h = new CustomEvent(r, {
			bubbles: !0,
			cancelable: !0
		}) : (h = document.createEvent("Event"), h.initEvent(r, !0, !0)), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
		var v = yt(yt({}, m), cn.getEventProperties(r, t));
		for (var y in v) h[y] = v[y];
		n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
	}
}
var un = ["evt"], B = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = wt(n, un);
	cn.pluginEvent.bind(X)(e, t, yt({
		dragEl: H,
		parentEl: U,
		ghostEl: W,
		rootEl: G,
		nextEl: dn,
		lastDownEl: fn,
		cloneEl: K,
		cloneHidden: pn,
		dragStarted: Dn,
		putSortable: J,
		activeSortable: X.active,
		originalEvent: r,
		oldIndex: mn,
		oldDraggableIndex: hn,
		newIndex: q,
		newDraggableIndex: gn,
		hideGhostForTarget: Gn,
		unhideGhostForTarget: Kn,
		cloneNowHidden: function() {
			pn = !0;
		},
		cloneNowShown: function() {
			pn = !1;
		},
		dispatchSortableEvent: function(e) {
			V({
				sortable: t,
				name: e,
				originalEvent: r
			});
		}
	}, i));
};
function V(e) {
	ln(yt({
		putSortable: J,
		cloneEl: K,
		targetEl: H,
		rootEl: G,
		oldIndex: mn,
		oldDraggableIndex: hn,
		newIndex: q,
		newDraggableIndex: gn
	}, e));
}
var H, U, W, G, dn, fn, K, pn, mn, q, hn, gn, _n, J, vn = !1, yn = !1, bn = [], xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An = !1, jn = !1, Mn, Y, Nn = [], Pn = !1, Fn = [], In = typeof document < "u", Ln = jt, Rn = Ot || Dt ? "cssFloat" : "float", zn = In && !Mt && !jt && "draggable" in document.createElement("div"), Bn = function() {
	if (In) {
		if (Dt) return !1;
		var e = document.createElement("x");
		return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
	}
}(), Vn = function(e, t) {
	var n = L(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = Ht(e, 0, t), a = Ht(e, 1, t), o = i && L(i), s = a && L(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + R(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + R(a).width;
	if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
	if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
	if (i && o.float && o.float !== "none") {
		var u = o.float === "left" ? "left" : "right";
		return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
	}
	return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[Rn] === "none" || a && n[Rn] === "none" && c + l > r) ? "vertical" : "horizontal";
}, Hn = function(e, t, n) {
	var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
	return r === o || i === s || r + a / 2 === o + c / 2;
}, Un = function(e, t) {
	var n;
	return bn.some(function(r) {
		var i = r[z].options.emptyInsertThreshold;
		if (i && !Ut(r)) {
			var a = R(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
			if (o && s) return n = r;
		}
	}), n;
}, Wn = function(e) {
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
	r && bt(r) == "object" || (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
}, Gn = function() {
	!Bn && W && L(W, "display", "none");
}, Kn = function() {
	!Bn && W && L(W, "display", "");
};
In && !Mt && document.addEventListener("click", function(e) {
	if (yn) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), yn = !1, !1;
}, !0);
var qn = function(e) {
	if (H) {
		e = e.touches ? e.touches[0] : e;
		var t = Un(e.clientX, e.clientY);
		if (t) {
			var n = {};
			for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
			n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[z]._onDragOver(n);
		}
	}
}, Jn = function(e) {
	H && H.parentNode[z]._isOutsideThisEl(e.target);
};
function X(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = St({}, t), e[z] = this;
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
			return Vn(e, this.options);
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
		supportPointer: X.supportPointer !== !1 && "PointerEvent" in window && !At,
		emptyInsertThreshold: 5
	};
	for (var r in cn.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in Wn(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = !t.forceFallback && zn, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? P(e, "pointerdown", this._onTapStart) : (P(e, "mousedown", this._onTapStart), P(e, "touchstart", this._onTapStart)), this.nativeDraggable && (P(e, "dragover", this), P(e, "dragenter", this)), bn.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), St(this, nn());
}
X.prototype = {
	constructor: X,
	_isOutsideThisEl: function(e) {
		!this.el.contains(e) && e !== this.el && (On = null);
	},
	_getDirection: function(e, t) {
		return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, H) : this.options.direction;
	},
	_onTapStart: function(e) {
		if (e.cancelable) {
			var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
			if (ir(n), !H && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && At && s && s.tagName.toUpperCase() === "SELECT") && (s = It(s, r.draggable, n, !1), !(s && s.animated) && fn !== s)) {
				if (mn = Wt(s), hn = Wt(s, r.draggable), typeof l == "function") {
					if (l.call(this, e, s, this)) {
						V({
							sortable: t,
							rootEl: c,
							name: "filter",
							targetEl: s,
							toEl: n,
							fromEl: n
						}), B("filter", t, { evt: e }), i && e.cancelable && e.preventDefault();
						return;
					}
				} else if (l && (l = l.split(",").some(function(r) {
					if (r = It(c, r.trim(), n, !1), r) return V({
						sortable: t,
						rootEl: r,
						name: "filter",
						targetEl: s,
						fromEl: n,
						toEl: n
					}), B("filter", t, { evt: e }), !0;
				}), l)) {
					i && e.cancelable && e.preventDefault();
					return;
				}
				r.handle && !It(c, r.handle, n, !1) || this._prepareDragStart(e, o, s);
			}
		}
	},
	_prepareDragStart: function(e, t, n) {
		var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
		if (n && !H && n.parentNode === i) {
			var c = R(n);
			if (G = i, H = n, U = H.parentNode, dn = H.nextSibling, fn = n, _n = a.group, X.dragged = H, xn = {
				target: H,
				clientX: (t || e).clientX,
				clientY: (t || e).clientY
			}, Tn = xn.clientX - c.left, En = xn.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, H.style["will-change"] = "all", s = function() {
				B("delayEnded", r, { evt: e }), X.eventCanceled ? r._onDrop() : (r._disableDelayedDragEvents(), !kt && r.nativeDraggable && (H.draggable = !0), r._triggerDragStart(e, t), V({
					sortable: r,
					name: "choose",
					originalEvent: e
				}), I(H, a.chosenClass, !0));
			}, a.ignore.split(",").forEach(function(e) {
				zt(H, e.trim(), Zn);
			}), P(o, "dragover", qn), P(o, "mousemove", qn), P(o, "touchmove", qn), P(o, "mouseup", r._onDrop), P(o, "touchend", r._onDrop), P(o, "touchcancel", r._onDrop), kt && this.nativeDraggable && (this.options.touchStartThreshold = 4, H.draggable = !0), B("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Ot || Dt))) {
				if (X.eventCanceled) {
					this._onDrop();
					return;
				}
				P(o, "mouseup", r._disableDelayedDrag), P(o, "touchend", r._disableDelayedDrag), P(o, "touchcancel", r._disableDelayedDrag), P(o, "mousemove", r._delayedDragTouchMoveHandler), P(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && P(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
			} else s();
		}
	},
	_delayedDragTouchMoveHandler: function(e) {
		var t = e.touches ? e.touches[0] : e;
		Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
	},
	_disableDelayedDrag: function() {
		H && Zn(H), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
	},
	_disableDelayedDragEvents: function() {
		var e = this.el.ownerDocument;
		F(e, "mouseup", this._disableDelayedDrag), F(e, "touchend", this._disableDelayedDrag), F(e, "touchcancel", this._disableDelayedDrag), F(e, "mousemove", this._delayedDragTouchMoveHandler), F(e, "touchmove", this._delayedDragTouchMoveHandler), F(e, "pointermove", this._delayedDragTouchMoveHandler);
	},
	_triggerDragStart: function(e, t) {
		t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? P(document, "pointermove", this._onTouchMove) : t ? P(document, "touchmove", this._onTouchMove) : P(document, "mousemove", this._onTouchMove) : (P(H, "dragend", this), P(G, "dragstart", this._onDragStart));
		try {
			document.selection ? ar(function() {
				document.selection.empty();
			}) : window.getSelection().removeAllRanges();
		} catch {}
	},
	_dragStarted: function(e, t) {
		if (vn = !1, G && H) {
			B("dragStarted", this, { evt: t }), this.nativeDraggable && P(document, "dragover", Jn);
			var n = this.options;
			!e && I(H, n.dragClass, !1), I(H, n.ghostClass, !0), X.active = this, e && this._appendGhost(), V({
				sortable: this,
				name: "start",
				originalEvent: t
			});
		} else this._nulling();
	},
	_emulateDragOver: function() {
		if (Sn) {
			this._lastX = Sn.clientX, this._lastY = Sn.clientY, Gn();
			for (var e = document.elementFromPoint(Sn.clientX, Sn.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(Sn.clientX, Sn.clientY), e !== t);) t = e;
			if (H.parentNode[z]._isOutsideThisEl(e), t) do {
				if (t[z]) {
					var n = void 0;
					if (n = t[z]._onDragOver({
						clientX: Sn.clientX,
						clientY: Sn.clientY,
						target: e,
						rootEl: t
					}), n && !this.options.dragoverBubble) break;
				}
				e = t;
			} while (t = t.parentNode);
			Kn();
		}
	},
	_onTouchMove: function(e) {
		if (xn) {
			var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = W && Rt(W, !0), o = W && a && a.a, s = W && a && a.d, c = Ln && Y && Gt(Y), l = (i.clientX - xn.clientX + r.x) / (o || 1) + (c ? c[0] - Nn[0] : 0) / (o || 1), u = (i.clientY - xn.clientY + r.y) / (s || 1) + (c ? c[1] - Nn[1] : 0) / (s || 1);
			if (!X.active && !vn) {
				if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
				this._onDragStart(e, !0);
			}
			if (W) {
				a ? (a.e += l - (Cn || 0), a.f += u - (wn || 0)) : a = {
					a: 1,
					b: 0,
					c: 0,
					d: 1,
					e: l,
					f: u
				};
				var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
				L(W, "webkitTransform", d), L(W, "mozTransform", d), L(W, "msTransform", d), L(W, "transform", d), Cn = l, wn = u, Sn = i;
			}
			e.cancelable && e.preventDefault();
		}
	},
	_appendGhost: function() {
		if (!W) {
			var e = this.options.fallbackOnBody ? document.body : G, t = R(H, !0, Ln, !0, e), n = this.options;
			if (Ln) {
				for (Y = e; L(Y, "position") === "static" && L(Y, "transform") === "none" && Y !== document;) Y = Y.parentNode;
				Y !== document.body && Y !== document.documentElement ? (Y === document && (Y = Bt()), t.top += Y.scrollTop, t.left += Y.scrollLeft) : Y = Bt(), Nn = Gt(Y);
			}
			W = H.cloneNode(!0), I(W, n.ghostClass, !1), I(W, n.fallbackClass, !0), I(W, n.dragClass, !0), L(W, "transition", ""), L(W, "transform", ""), L(W, "box-sizing", "border-box"), L(W, "margin", 0), L(W, "top", t.top), L(W, "left", t.left), L(W, "width", t.width), L(W, "height", t.height), L(W, "opacity", "0.8"), L(W, "position", Ln ? "absolute" : "fixed"), L(W, "zIndex", "100000"), L(W, "pointerEvents", "none"), X.ghost = W, e.appendChild(W), L(W, "transform-origin", Tn / parseInt(W.style.width) * 100 + "% " + En / parseInt(W.style.height) * 100 + "%");
		}
	},
	_onDragStart: function(e, t) {
		var n = this, r = e.dataTransfer, i = n.options;
		B("dragStart", this, { evt: e }), X.eventCanceled ? this._onDrop() : (B("setupClone", this), X.eventCanceled || (K = en(H), K.removeAttribute("id"), K.draggable = !1, K.style["will-change"] = "", this._hideClone(), I(K, this.options.chosenClass, !1), X.clone = K), n.cloneId = ar(function() {
			B("clone", n), !X.eventCanceled && (n.options.removeCloneOnHide || G.insertBefore(K, H), n._hideClone(), V({
				sortable: n,
				name: "clone"
			}));
		}), !t && I(H, i.dragClass, !0), t ? (yn = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (F(document, "mouseup", n._onDrop), F(document, "touchend", n._onDrop), F(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, H)), P(document, "drop", n), L(H, "transform", "translateZ(0)")), vn = !0, n._dragStartId = ar(n._dragStarted.bind(n, t, e)), P(document, "selectstart", n), Dn = !0, At && L(document.body, "user-select", "none"));
	},
	_onDragOver: function(e) {
		var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = X.active, l = _n === s, u = o.sort, d = J || c, f, p = this, m = !1;
		if (Pn) return;
		function h(o, s) {
			B(o, p, yt({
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
					return Xn(G, t, H, r, n, R(n), e, i);
				},
				changed: v
			}, s));
		}
		function g() {
			h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
		}
		function _(r) {
			return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (I(H, J ? J.options.ghostClass : c.options.ghostClass, !1), I(H, o.ghostClass, !0)), J !== p && p !== X.active ? J = p : p === X.active && J && (J = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
				h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
			}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === H && !H.animated || n === t && !n.animated) && (On = null), !o.dragoverBubble && !e.rootEl && n !== document && (H.parentNode[z]._isOutsideThisEl(e.target), !r && qn(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
		}
		function v() {
			q = Wt(H), gn = Wt(H, o.draggable), V({
				sortable: p,
				name: "change",
				toEl: t,
				newIndex: q,
				newDraggableIndex: gn,
				originalEvent: e
			});
		}
		if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = It(n, o.draggable, t, !0), h("dragOver"), X.eventCanceled) return m;
		if (H.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
		if (yn = !1, c && !o.disabled && (l ? u || (a = U !== G) : J === this || (this.lastPutMode = _n.checkPull(this, c, H, e)) && s.checkPut(this, c, H, e))) {
			if (f = this._getDirection(e, n) === "vertical", r = R(H), h("dragOverValid"), X.eventCanceled) return m;
			if (a) return U = G, g(), this._hideClone(), h("revert"), X.eventCanceled || (dn ? G.insertBefore(H, dn) : G.appendChild(H)), _(!0);
			var y = Ut(t, o.draggable);
			if (!y || er(e, f, this) && !y.animated) {
				if (y === H) return _(!1);
				if (y && t === e.target && (n = y), n && (i = R(n)), Xn(G, t, H, r, n, i, e, !!n) !== !1) return g(), y && y.nextSibling ? t.insertBefore(H, y.nextSibling) : t.appendChild(H), U = t, v(), _(!0);
			} else if (y && $n(e, f, this)) {
				var b = Ht(t, 0, o, !0);
				if (b === H) return _(!1);
				if (n = b, i = R(n), Xn(G, t, H, r, n, i, e, !1) !== !1) return g(), t.insertBefore(H, b), U = t, v(), _(!0);
			} else if (n.parentNode === t) {
				i = R(n);
				var x = 0, S, C = H.parentNode !== t, w = !Hn(H.animated && H.toRect || r, n.animated && n.toRect || i, f), T = f ? "top" : "left", E = Vt(n, "top", "top") || Vt(H, "top", "top"), D = E ? E.scrollTop : void 0;
				On !== n && (S = i[T], An = !1, jn = !w && o.invertSwap || C), x = tr(e, n, i, f, w ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, jn, On === n);
				var ee;
				if (x !== 0) {
					var te = Wt(H);
					do
						te -= x, ee = U.children[te];
					while (ee && (L(ee, "display") === "none" || ee === W));
				}
				if (x === 0 || ee === n) return _(!1);
				On = n, kn = x;
				var O = n.nextElementSibling, ne = !1;
				ne = x === 1;
				var re = Xn(G, t, H, r, n, i, e, ne);
				if (re !== !1) return (re === 1 || re === -1) && (ne = re === 1), Pn = !0, setTimeout(Qn, 30), g(), ne && !O ? t.appendChild(H) : n.parentNode.insertBefore(H, ne ? O : n), E && $t(E, 0, D - E.scrollTop), U = H.parentNode, S !== void 0 && !jn && (Mn = Math.abs(S - R(n)[T])), v(), _(!0);
			}
			if (t.contains(H)) return _(!1);
		}
		return !1;
	},
	_ignoreWhileAnimating: null,
	_offMoveEvents: function() {
		F(document, "mousemove", this._onTouchMove), F(document, "touchmove", this._onTouchMove), F(document, "pointermove", this._onTouchMove), F(document, "dragover", qn), F(document, "mousemove", qn), F(document, "touchmove", qn);
	},
	_offUpEvents: function() {
		var e = this.el.ownerDocument;
		F(e, "mouseup", this._onDrop), F(e, "touchend", this._onDrop), F(e, "pointerup", this._onDrop), F(e, "touchcancel", this._onDrop), F(document, "selectstart", this);
	},
	_onDrop: function(e) {
		var t = this.el, n = this.options;
		q = Wt(H), gn = Wt(H, n.draggable), B("drop", this, { evt: e }), U = H && H.parentNode, q = Wt(H), gn = Wt(H, n.draggable), X.eventCanceled || (vn = !1, jn = !1, An = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), or(this.cloneId), or(this._dragStartId), this.nativeDraggable && (F(document, "drop", this), F(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), At && L(document.body, "user-select", ""), L(H, "transform", ""), e && (Dn && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), W && W.parentNode && W.parentNode.removeChild(W), (G === U || J && J.lastPutMode !== "clone") && K && K.parentNode && K.parentNode.removeChild(K), H && (this.nativeDraggable && F(H, "dragend", this), Zn(H), H.style["will-change"] = "", Dn && !vn && I(H, J ? J.options.ghostClass : this.options.ghostClass, !1), I(H, this.options.chosenClass, !1), V({
			sortable: this,
			name: "unchoose",
			toEl: U,
			newIndex: null,
			newDraggableIndex: null,
			originalEvent: e
		}), G === U ? q !== mn && q >= 0 && (V({
			sortable: this,
			name: "update",
			toEl: U,
			originalEvent: e
		}), V({
			sortable: this,
			name: "sort",
			toEl: U,
			originalEvent: e
		})) : (q >= 0 && (V({
			rootEl: U,
			name: "add",
			toEl: U,
			fromEl: G,
			originalEvent: e
		}), V({
			sortable: this,
			name: "remove",
			toEl: U,
			originalEvent: e
		}), V({
			rootEl: U,
			name: "sort",
			toEl: U,
			fromEl: G,
			originalEvent: e
		}), V({
			sortable: this,
			name: "sort",
			toEl: U,
			originalEvent: e
		})), J && J.save()), X.active && ((q == null || q === -1) && (q = mn, gn = hn), V({
			sortable: this,
			name: "end",
			toEl: U,
			originalEvent: e
		}), this.save())))), this._nulling();
	},
	_nulling: function() {
		B("nulling", this), G = H = U = W = dn = K = fn = pn = xn = Sn = Dn = q = gn = mn = hn = On = kn = J = _n = X.dragged = X.ghost = X.clone = X.active = null, Fn.forEach(function(e) {
			e.checked = !0;
		}), Fn.length = Cn = wn = 0;
	},
	handleEvent: function(e) {
		switch (e.type) {
			case "drop":
			case "dragend":
				this._onDrop(e);
				break;
			case "dragenter":
			case "dragover":
				H && (this._onDragOver(e), Yn(e));
				break;
			case "selectstart": e.preventDefault();
		}
	},
	toArray: function() {
		for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], It(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || rr(t));
		return e;
	},
	sort: function(e, t) {
		var n = {}, r = this.el;
		this.toArray().forEach(function(e, t) {
			var i = r.children[t];
			It(i, this.options.draggable, r, !1) && (n[e] = i);
		}, this), t && this.captureAnimationState(), e.forEach(function(e) {
			n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
		}), t && this.animateAll();
	},
	save: function() {
		var e = this.options.store;
		e && e.set && e.set(this);
	},
	closest: function(e, t) {
		return It(e, t || this.options.draggable, this.el, !1);
	},
	option: function(e, t) {
		var n = this.options;
		if (t === void 0) return n[e];
		var r = cn.modifyOption(this, e, t);
		n[e] = r === void 0 ? t : r, e === "group" && Wn(n);
	},
	destroy: function() {
		B("destroy", this);
		var e = this.el;
		e[z] = null, F(e, "mousedown", this._onTapStart), F(e, "touchstart", this._onTapStart), F(e, "pointerdown", this._onTapStart), this.nativeDraggable && (F(e, "dragover", this), F(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
			e.removeAttribute("draggable");
		}), this._onDrop(), this._disableDelayedDragEvents(), bn.splice(bn.indexOf(this.el), 1), this.el = e = null;
	},
	_hideClone: function() {
		if (!pn) {
			if (B("hideClone", this), X.eventCanceled) return;
			L(K, "display", "none"), this.options.removeCloneOnHide && K.parentNode && K.parentNode.removeChild(K), pn = !0;
		}
	},
	_showClone: function(e) {
		if (e.lastPutMode !== "clone") this._hideClone();
		else if (pn) {
			if (B("showClone", this), X.eventCanceled) return;
			H.parentNode == G && !this.options.group.revertClone ? G.insertBefore(K, H) : dn ? G.insertBefore(K, dn) : G.appendChild(K), this.options.group.revertClone && this.animate(H, K), L(K, "display", ""), pn = !1;
		}
	}
};
function Yn(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function Xn(e, t, n, r, i, a, o, s) {
	var c, l = e[z], u = l.options.onMove, d;
	return window.CustomEvent && !Dt && !Ot ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event"), c.initEvent("move", !0, !0)), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || R(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function Zn(e) {
	e.draggable = !1;
}
function Qn() {
	Pn = !1;
}
function $n(e, t, n) {
	var r = R(Ht(n.el, 0, n.options, !0)), i = tn(n.el, n.options, W), a = 10;
	return t ? e.clientX < i.left - a || e.clientY < r.top && e.clientX < r.right : e.clientY < i.top - a || e.clientY < r.bottom && e.clientX < r.left;
}
function er(e, t, n) {
	var r = R(Ut(n.el, n.options.draggable)), i = tn(n.el, n.options, W), a = 10;
	return t ? e.clientX > i.right + a || e.clientY > r.bottom && e.clientX > r.left : e.clientY > i.bottom + a || e.clientX > r.right && e.clientY > r.top;
}
function tr(e, t, n, r, i, a, o, s) {
	var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
	if (!o) {
		if (s && Mn < l * i) {
			if (!An && (kn === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (An = !0), An) f = !0;
			else if (kn === 1 ? c < u + Mn : c > d - Mn) return -kn;
		} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return nr(t);
	}
	return f ||= o, f && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
}
function nr(e) {
	return Wt(H) < Wt(e) ? 1 : -1;
}
function rr(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function ir(e) {
	Fn.length = 0;
	for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
		var r = t[n];
		r.checked && Fn.push(r);
	}
}
function ar(e) {
	return setTimeout(e, 0);
}
function or(e) {
	return clearTimeout(e);
}
In && P(document, "touchmove", function(e) {
	(X.active || vn) && e.cancelable && e.preventDefault();
}), X.utils = {
	on: P,
	off: F,
	css: L,
	find: zt,
	is: function(e, t) {
		return !!It(e, t, e, !1);
	},
	extend: Jt,
	throttle: Zt,
	closest: It,
	toggleClass: I,
	clone: en,
	index: Wt,
	nextTick: ar,
	cancelNextTick: or,
	detectDirection: Vn,
	getChild: Ht
}, X.get = function(e) {
	return e[z];
}, X.mount = function() {
	var e = [...arguments];
	e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
		if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
		e.utils && (X.utils = yt(yt({}, X.utils), e.utils)), cn.mount(e);
	});
}, X.create = function(e, t) {
	return new X(e, t);
}, X.version = Tt;
var Z = [], sr, cr, lr = !1, ur, dr, fr, pr;
function mr() {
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
			this.sortable.nativeDraggable ? P(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? P(document, "pointermove", this._handleFallbackAutoScroll) : t.touches ? P(document, "touchmove", this._handleFallbackAutoScroll) : P(document, "mousemove", this._handleFallbackAutoScroll);
		},
		dragOverCompleted: function(e) {
			var t = e.originalEvent;
			!this.options.dragOverBubble && !t.rootEl && this._handleAutoScroll(t);
		},
		drop: function() {
			this.sortable.nativeDraggable ? F(document, "dragover", this._handleAutoScroll) : (F(document, "pointermove", this._handleFallbackAutoScroll), F(document, "touchmove", this._handleFallbackAutoScroll), F(document, "mousemove", this._handleFallbackAutoScroll)), gr(), hr(), Qt();
		},
		nulling: function() {
			fr = cr = sr = lr = pr = ur = dr = null, Z.length = 0;
		},
		_handleFallbackAutoScroll: function(e) {
			this._handleAutoScroll(e, !0);
		},
		_handleAutoScroll: function(e, t) {
			var n = this, r = (e.touches ? e.touches[0] : e).clientX, i = (e.touches ? e.touches[0] : e).clientY, a = document.elementFromPoint(r, i);
			if (fr = e, t || this.options.forceAutoScrollFallback || Ot || Dt || At) {
				_r(e, this.options, a, t);
				var o = qt(a, !0);
				lr && (!pr || r !== ur || i !== dr) && (pr && gr(), pr = setInterval(function() {
					var a = qt(document.elementFromPoint(r, i), !0);
					a !== o && (o = a, hr()), _r(e, n.options, a, t);
				}, 10), ur = r, dr = i);
			} else {
				if (!this.options.bubbleScroll || qt(a, !0) === Bt()) {
					hr();
					return;
				}
				_r(e, this.options, qt(a, !1), !1);
			}
		}
	}, St(e, {
		pluginName: "scroll",
		initializeByDefault: !0
	});
}
function hr() {
	Z.forEach(function(e) {
		clearInterval(e.pid);
	}), Z = [];
}
function gr() {
	clearInterval(pr);
}
var _r = Zt(function(e, t, n, r) {
	if (t.scroll) {
		var i = (e.touches ? e.touches[0] : e).clientX, a = (e.touches ? e.touches[0] : e).clientY, o = t.scrollSensitivity, s = t.scrollSpeed, c = Bt(), l = !1, u;
		cr !== n && (cr = n, hr(), sr = t.scroll, u = t.scrollFn, sr === !0 && (sr = qt(n, !0)));
		var d = 0, f = sr;
		do {
			var p = f, m = R(p), h = m.top, g = m.bottom, _ = m.left, v = m.right, y = m.width, b = m.height, x = void 0, S = void 0, C = p.scrollWidth, w = p.scrollHeight, T = L(p), E = p.scrollLeft, D = p.scrollTop;
			p === c ? (x = y < C && (T.overflowX === "auto" || T.overflowX === "scroll" || T.overflowX === "visible"), S = b < w && (T.overflowY === "auto" || T.overflowY === "scroll" || T.overflowY === "visible")) : (x = y < C && (T.overflowX === "auto" || T.overflowX === "scroll"), S = b < w && (T.overflowY === "auto" || T.overflowY === "scroll"));
			var ee = x && (Math.abs(v - i) <= o && E + y < C) - (Math.abs(_ - i) <= o && !!E), te = S && (Math.abs(g - a) <= o && D + b < w) - (Math.abs(h - a) <= o && !!D);
			if (!Z[d]) for (var O = 0; O <= d; O++) Z[O] || (Z[O] = {});
			(Z[d].vx != ee || Z[d].vy != te || Z[d].el !== p) && (Z[d].el = p, Z[d].vx = ee, Z[d].vy = te, clearInterval(Z[d].pid), (ee != 0 || te != 0) && (l = !0, Z[d].pid = setInterval(function() {
				r && this.layer === 0 && X.active._onTouchMove(fr);
				var t = Z[this.layer].vy ? Z[this.layer].vy * s : 0, n = Z[this.layer].vx ? Z[this.layer].vx * s : 0;
				typeof u == "function" && u.call(X.dragged.parentNode[z], n, t, e, fr, Z[this.layer].el) !== "continue" || $t(Z[this.layer].el, n, t);
			}.bind({ layer: d }), 24))), d++;
		} while (t.bubbleScroll && f !== c && (f = qt(f, !1)));
		lr = l;
	}
}, 30), vr = function(e) {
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
function yr() {}
yr.prototype = {
	startIndex: null,
	dragStart: function(e) {
		var t = e.oldDraggableIndex;
		this.startIndex = t;
	},
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable;
		this.sortable.captureAnimationState(), n && n.captureAnimationState();
		var r = Ht(this.sortable.el, this.startIndex, this.options);
		r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
	},
	drop: vr
}, St(yr, { pluginName: "revertOnSpill" });
function br() {}
br.prototype = {
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable || this.sortable;
		n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
	},
	drop: vr
}, St(br, { pluginName: "removeOnSpill" }), X.mount(new mr()), X.mount(br, yr);
function xr(e) {
	return e == null ? e : JSON.parse(JSON.stringify(e));
}
function Sr(e) {
	h() && ee(e);
}
function Cr(e) {
	h() ? E(e) : S(e);
}
var wr = null, Tr = null;
function Er(e = null, t = null) {
	wr = e, Tr = t;
}
function Dr() {
	return {
		data: wr,
		clonedData: Tr
	};
}
var Or = Symbol("cloneElement");
function kr(...e) {
	let t = h()?.proxy, n = null, r = e[0], [, i, a] = e;
	Array.isArray(M(i)) || (a = i, i = null);
	let o = null, { immediate: s = !0, clone: c = xr, forceFallback: l, fallbackOnBody: u, customUpdate: d } = M(a) ?? {};
	function f(e) {
		let { from: t, oldIndex: r, item: a } = e, o = Array.from(t.childNodes);
		n = l && !u ? o.slice(0, -1) : o;
		let s = M(M(i)?.[r]), d = c(s);
		Er(s, d), a[Or] = d;
	}
	function p(e) {
		let t = e.item[Or];
		if (!st(t)) {
			if (ut(e.item), y(i)) {
				let n = [...M(i)];
				i.value = ot(n, e.newDraggableIndex, t);
				return;
			}
			ot(M(i), e.newDraggableIndex, t);
		}
	}
	function m(e) {
		let { from: t, item: n, oldIndex: r, oldDraggableIndex: a, pullMode: o, clone: s } = e;
		if (lt(t, n, r), o === "clone") ut(s);
		else if (y(i)) {
			let e = [...M(i)];
			i.value = at(e, a);
		} else at(M(i), a);
	}
	function g(e) {
		if (d) {
			d(e);
			return;
		}
		let { from: t, item: n, oldIndex: r, oldDraggableIndex: a, newDraggableIndex: o } = e;
		if (ut(n), lt(t, n, r), y(i)) {
			let e = [...M(i)];
			i.value = nt(e, a, o);
		} else nt(M(i), a, o);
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
			if (Er(), o) throw o;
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
		let n = M(r);
		return e ||= ct(n) ? dt(n, t?.$el) : n, e && !mt(e) && (e = e.$el), e || tt("Root element not found"), e;
	}
	function x() {
		let e = M(a) ?? {}, { immediate: t, clone: n } = e, r = Qe(e, ["immediate", "clone"]);
		return ht(r, (e, t) => {
			gt(e) && (r[e] = (e, ...n) => (_t(e, Dr()), t(e, ...n)));
		}), pt(i === null ? {} : v, r);
	}
	let C = (e) => {
		e = b(e), o && w.destroy(), o = new X(e, x());
	};
	ge(() => a, () => {
		o && ht(x(), (e, t) => {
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
	return Cr(() => {
		s && C();
	}), Sr(w.destroy), Ze({
		start: C,
		pause: () => w?.option("disabled", !0),
		resume: () => w?.option("disabled", !1)
	}, w);
}
var Ar = [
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
], jr = [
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
	...Ar.map((e) => `on${e.replace(/^\S/, (e) => e.toUpperCase())}`)
], Mr = p({
	name: "VueDraggable",
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: jr,
	emits: ["update:modelValue", ...Ar],
	setup(e, { slots: t, emit: n, expose: r, attrs: i }) {
		let o = Ar.reduce((e, t) => {
			let r = `on${t.replace(/^\S/, (e) => e.toUpperCase())}`;
			return e[r] = (...e) => n(t, ...e), e;
		}, {}), s = a(() => {
			let t = ue(e), { modelValue: n } = t, r = Qe(t, ["modelValue"]), a = Object.entries(r).reduce((e, [t, n]) => {
				let r = M(n);
				return r !== void 0 && (e[t] = r), e;
			}, {});
			return Ze(Ze({}, o), it(Ze(Ze({}, i), a)));
		}), c = a({
			get: () => e.modelValue,
			set: (e) => n("update:modelValue", e)
		}), l = ie(), u = re(kr(e.target || l, c, s));
		return r(u), () => g(e.tag || "div", { ref: l }, (t?.default)?.call(t, u));
	}
}), Nr = {
	mounted: "mounted",
	unmounted: "unmounted"
};
Nr.mounted, Nr.unmounted;
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/constants/globals.mjs
var Pr = typeof window < "u";
Pr && ("ontouchstart" in window || window.navigator.maxTouchPoints), Pr && "matchMedia" in window && window.matchMedia;
var Fr = Pr && "ResizeObserver" in window, Ir = Pr && "IntersectionObserver" in window;
Pr && "MutationObserver" in window, process.env.NODE_ENV !== "production" !== void 0 && process.env.NODE_ENV !== "production" || process.env.VITE_LOGGER_ENABLED !== void 0 && process.env.VITE_LOGGER_ENABLED;
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/utilities/errors.mjs
var Lr = class extends Error {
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
function Rr(e, t) {
	let n = v(e, t);
	if (/* @__PURE__ */ Ce(n)) throw new Lr(`Context "${String(e)}" not found. Ensure it's provided by an ancestor.`, {
		code: "V0_CONTEXT_MISSING",
		key: e
	});
	return n;
}
function zr(e, t, n) {
	return n ? n.provide(e, t) : ne(e, t), t;
}
function Br(e, t) {
	if (/* @__PURE__ */ N(e) || /* @__PURE__ */ Se(e)) {
		process.env.NODE_ENV !== "production" && /* @__PURE__ */ N(e) && !e.includes(":") && console.warn(`[v0:context] String key "${e}" has no namespace separator. Use "namespace:key" format (e.g. "v0:theme") to prevent collisions.`);
		let n = e;
		function r(e, t) {
			return zr(n, e, t);
		}
		function i() {
			return Rr(n, t);
		}
		return [i, r];
	}
	let n = /* @__PURE__ */ Te(e) ? e.suffix : void 0;
	function r(e, t, r) {
		return zr(n ? `${e}:${n}` : e, t, r);
	}
	function i(e, t) {
		return Rr(n ? `${e}:${n}` : e, t);
	}
	return [i, r];
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/createTrinity/index.mjs
function Vr(e, t, n) {
	if (/* @__PURE__ */ N(e)) {
		let [n, r] = Br(e), i = t;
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
var Hr = Symbol.for("v0:installed-plugins");
function Ur(e) {
	let t = e._context;
	return t[Hr] ??= /* @__PURE__ */ new Map();
}
function Wr(e, t, n) {
	let r = Ur(e).get(t);
	r && (r.context = n);
}
function Gr(e) {
	/* v8 ignore next -- __DEV__ is a build-time constant; production short-circuits */
	!/* @__PURE__ */ Ce(process.env.NODE_ENV !== "production") && process.env.NODE_ENV !== "production" && Pr && import("./devtools-CgczuguQ.js").then((t) => t.sync(e, Ur(e)));
}
function Kr(e) {
	return { install(t) {
		t.runWithContext(() => {
			let n = Ur(t);
			n.has(e.namespace) || (n.set(e.namespace, {
				namespace: e.namespace,
				devtools: e.devtools === !0,
				inspect: e.inspect
			}), e.provide(t), e.setup?.(t), e.devtools && Gr(t));
		});
	} };
}
function qr(e) {
	return e.startsWith("v0:") ? e.slice(3) : e;
}
function Jr() {
	return Rr("v0:storage");
}
function Yr(e, t, n) {
	function r(n = {}) {
		let { namespace: r = e, persist: i, devtools: a, ...o } = n;
		return Vr(r, t(o));
	}
	function i(t = {}) {
		let { namespace: i = e, persist: a, devtools: o, ...s } = t, c = o ?? n?.devtools ?? !1, l = n?.inspect, u;
		return Kr({
			namespace: i,
			devtools: c,
			inspect: l ? (e) => l(e) : void 0,
			provide: (e) => {
				let [, t, o] = r({
					...s,
					namespace: i
				});
				if (u = o, t(u, e), Wr(e, i, u), a && n?.restore) {
					let e = Jr(), t = qr(i), r = e.get(t);
					/* @__PURE__ */ Ae(r.value) || n.restore(u, r.value);
				}
			},
			setup: n?.setup || a ? (e) => {
				let t = u;
				if (n?.setup?.(t, e, s), a && n?.persist) {
					let r = Jr(), a = qr(i), o = r.get(a), s = ge(() => n.persist(t), (e) => {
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
		return Rr(t);
	}
	return [
		r,
		i,
		a
	];
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/toElement/index.mjs
function Xr(e) {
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
function Zr(e) {
	if (!e) return;
	if (/* @__PURE__ */ we(e)) return e;
	let t = /* @__PURE__ */ be(e) ? e() : /* @__PURE__ */ Te(e) && "value" in e ? e.value : e;
	if (t) {
		if (/* @__PURE__ */ we(t)) return t;
		if (/* @__PURE__ */ Te(t) && "$el" in t) return Xr(t);
	}
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useHydration/index.mjs
function Qr() {
	let e = A(!1), t = A(!1);
	function n() {
		e.value = !0;
	}
	function r() {
		t.value = !0;
	}
	return {
		isHydrated: k(e),
		isSettled: k(t),
		hydrate: n,
		settle: r
	};
}
function $r() {
	return {
		isHydrated: k(A(!0)),
		isSettled: k(A(!0)),
		hydrate: () => {},
		settle: () => {}
	};
}
var [ei, ti, ni] = /* @__PURE__ */ Yr("v0:hydration", () => Qr(), {
	fallback: () => $r(),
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
function ri(e, t, n) {
	let { isHydrated: r } = ni(), i = j(() => /* @__PURE__ */ Zr(e)), a = A(void 0), o = A(!1), s = j(() => !!a.value && !o.value);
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
	return D(m, !0), {
		isActive: k(s),
		isPaused: k(o),
		pause: f,
		resume: p,
		stop: m
	};
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useResizeObserver/index.mjs
/* #__NO_SIDE_EFFECTS__ */
function ii(e) {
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
	}, p = /* @__PURE__ */ N(n.writingMode) && n.writingMode.startsWith("vertical"), m = p ? f : d, h = p ? d : f;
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
function ai(e, t, n = {}) {
	return ri(e, t, {
		supports: Fr,
		once: n.once,
		create: (e) => new ResizeObserver((t) => {
			e(t.map((e) => {
				let t = e.borderBoxSize && e.contentBoxSize ? e : /* @__PURE__ */ ii(e.target);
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
		immediate: n.immediate ? (e) => [/* @__PURE__ */ ii(e)] : void 0
	});
}
function oi(e) {
	let t = A(0), n = A(0), { pause: r, resume: i, stop: a, isActive: o, isPaused: s } = ai(e, (e) => {
		let r = e[0];
		/* v8 ignore next 4 -- defensive: ResizeObserver always passes an entry array with at least one entry */
		r && (t.value = r.contentRect.width, n.value = r.contentRect.height);
	}, { immediate: !0 });
	function c() {
		t.value = 0, n.value = 0, r();
	}
	return {
		width: k(t),
		height: k(n),
		isActive: k(o),
		isPaused: k(s),
		pause: c,
		resume: i,
		stop: a
	};
}
// node_modules/.pnpm/@vuetify+v0@1.4.0_vue@3.5.47/node_modules/@vuetify/v0/dist/composables/useIntersectionObserver/index.mjs
function si(e, t, n = {}) {
	let r = A(!1);
	return {
		...ri(e, t, {
			supports: Ir,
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
		isIntersecting: k(r)
	};
}
function ci(e, t = {}) {
	let n = A(!1), r = A(0), { pause: i, resume: a, stop: o, isActive: s, isPaused: c } = si(e, (e) => {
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
		isIntersecting: k(n),
		intersectionRatio: k(r),
		isActive: s,
		isPaused: c,
		pause: l,
		resume: a,
		stop: o
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/propsFactory.js
function Q(e, t) {
	return (n) => Object.keys(e).reduce((r, i) => {
		let a = Te(e[i]) ? e[i] : { type: e[i] };
		return r[i] = n && i in n ? {
			...a,
			default: n[i]
		} : a, t && !r[i].source && (r[i].source = t), r;
	}, {});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/component.js
var li = Q({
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
function ui(e) {
	he(`Vuetify: ${e}`);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/globals.js
var di = typeof window < "u";
di && "IntersectionObserver" in window, di && ("ontouchstart" in window || window.navigator.maxTouchPoints), di && "EyeDropper" in window;
var fi = di && "matchMedia" in window && be(window.matchMedia), pi = () => fi && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
di && CSS?.supports?.("-webkit-backdrop-filter", "none"), di && CSS?.supports?.("field-sizing", "content");
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/helpers.js
function $(e, t = "px") {
	if (Ae(e) || e === "") return;
	let n = Number(e);
	if (isNaN(n)) return String(e);
	if (isFinite(n)) return `${n}${t}`;
}
function mi(e) {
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
function hi(e, t) {
	return t.every((t) => Object.hasOwn(e, t));
}
function gi(e, t) {
	let n = {};
	for (let r of t) Object.prototype.hasOwnProperty.call(e, r) && (n[r] = e[r]);
	return n;
}
function _i(e) {
	return Ae(e) ? [] : Array.isArray(e) ? e : [e];
}
function vi(e, t = 0, n = 1) {
	return Math.max(t, Math.min(n, e));
}
function yi(e, t, n = "0") {
	return e + n.repeat(Math.max(0, t - e.length));
}
function bi(e, t = 1) {
	let n = [], r = 0;
	for (; r < e.length;) n.push(e.substr(r, t)), r += t;
	return n;
}
function xi(e = {}, t = {}, n, r) {
	let i = {};
	for (let t in e) i[t] = e[t];
	for (let a in t) {
		let o = t[a];
		if (r && !r(a, o)) continue;
		let s = e[a];
		i[a] = mi(s) && mi(o) ? xi(s, o, n, r) : n && Array.isArray(s) && Array.isArray(o) ? n(s, o) : o;
	}
	return i;
}
function Si(t) {
	return t.map((t) => t.type === e ? Si(t.children) : t).flat();
}
function Ci(e = "") {
	if (Ci.cache.has(e)) return Ci.cache.get(e);
	let t = e.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
	return Ci.cache.set(e, t), t;
}
Ci.cache = /* @__PURE__ */ new Map();
function wi(e, t) {
	if (!t || typeof t != "object") return [];
	if (Array.isArray(t)) return t.map((t) => wi(e, t)).flat(1);
	if (t.suspense) return wi(e, t.ssContent);
	if (Array.isArray(t.children)) return t.children.map((t) => wi(e, t)).flat(1);
	if (t.component) {
		if (Object.getOwnPropertyDescriptor(t.component.provides, e)) return [t.component];
		if (t.component.subTree) return wi(e, t.component.subTree).flat(1);
	}
	return [];
}
function Ti(e) {
	let t = a(e), n = {};
	for (let e in t.value) n[e] = j(() => t.value[e]);
	return n;
}
function Ei(e, t) {
	return e.includes(t);
}
function Di(e, t) {
	return t = "on" + i(t), !!(e[t] || e[`${t}Once`] || e[`${t}Capture`] || e[`${t}OnceCapture`] || e[`${t}CaptureOnce`]);
}
function Oi(e) {
	return N(e) || xe(e) || ke(e) || typeof e == "bigint";
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/anchor.js
var ki = ["top", "bottom"], Ai = [
	"start",
	"end",
	"left",
	"right"
];
function ji(e, t) {
	let [n, r] = e.split(" ");
	return r ||= Ei(ki, n) ? "start" : Ei(Ai, n) ? "top" : "center", {
		side: Mi(n, t),
		align: Mi(r, t)
	};
}
function Mi(e, t) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/box.js
var Ni = class {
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
function Pi(e) {
	if (Array.isArray(e)) {
		let t = document.body.currentCSSZoom ?? 1, n = 1 + (1 - t) / t;
		return new Ni({
			x: e[0] * n,
			y: e[1] * n,
			width: 0 * n,
			height: 0 * n
		});
	}
	return new Ni(e);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/color/APCA.js
var Fi = 2.4, Ii = .2126729, Li = .7151522, Ri = .072175, zi = .55, Bi = .58, Vi = .57, Hi = .62, Ui = .03, Wi = 1.45, Gi = 5e-4, Ki = 1.25, qi = 1.25, Ji = .078, Yi = 12.82051282051282, Xi = .06, Zi = .001;
function Qi(e, t) {
	let n = (e.r / 255) ** Fi, r = (e.g / 255) ** Fi, i = (e.b / 255) ** Fi, a = (t.r / 255) ** Fi, o = (t.g / 255) ** Fi, s = (t.b / 255) ** Fi, c = n * Ii + r * Li + i * Ri, l = a * Ii + o * Li + s * Ri;
	if (c <= Ui && (c += (Ui - c) ** Wi), l <= Ui && (l += (Ui - l) ** Wi), Math.abs(l - c) < Gi) return 0;
	let u;
	if (l > c) {
		let e = (l ** zi - c ** Bi) * Ki;
		u = e < Zi ? 0 : e < Ji ? e - e * Yi * Xi : e - Xi;
	} else {
		let e = (l ** Hi - c ** Vi) * qi;
		u = e > -.001 ? 0 : e > -.078 ? e - e * Yi * Xi : e + Xi;
	}
	return u * 100;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/colorUtils.js
function $i(e) {
	return !!e && /^(#|var\(--|(rgb|hsl)a?\()/.test(e);
}
function ea(e) {
	return $i(e) && !/^((rgb|hsl)a?\()?var\(--/.test(e);
}
var ta = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/, na = {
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
	hsl: (e, t, n, r) => aa({
		h: e,
		s: t,
		l: n,
		a: r
	}),
	hsla: (e, t, n, r) => aa({
		h: e,
		s: t,
		l: n,
		a: r
	}),
	hsv: (e, t, n, r) => ia({
		h: e,
		s: t,
		v: n,
		a: r
	}),
	hsva: (e, t, n, r) => ia({
		h: e,
		s: t,
		v: n,
		a: r
	})
};
function ra(e) {
	if (xe(e)) return (isNaN(e) || e < 0 || e > 0xffffff) && ui(`'${e}' is not a valid hex color`), {
		r: (e & 0xff0000) >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
	if (N(e) && ta.test(e)) {
		let { groups: t } = e.match(ta), { fn: n, values: r } = t, i = r.split(/,\s*|\s*\/\s*|\s+/).map((e, t) => e.endsWith("%") || t > 0 && t < 3 && [
			"hsl",
			"hsla",
			"hsv",
			"hsva"
		].includes(n) ? parseFloat(e) / 100 : parseFloat(e));
		return na[n](...i);
	}
	if (N(e)) {
		let t = e.startsWith("#") ? e.slice(1) : e;
		[3, 4].includes(t.length) ? t = t.split("").map((e) => e + e).join("") : [6, 8].includes(t.length) || ui(`'${e}' is not a valid hex(a) color`);
		let n = parseInt(t, 16);
		return (isNaN(n) || n < 0 || n > 0xffffffff) && ui(`'${e}' is not a valid hex(a) color`), sa(t);
	}
	if (Te(e)) {
		if (hi(e, [
			"r",
			"g",
			"b"
		])) return e;
		if (hi(e, [
			"h",
			"s",
			"l"
		])) return ia(oa(e));
		if (hi(e, [
			"h",
			"s",
			"v"
		])) return ia(e);
	}
	throw TypeError(`Invalid color: ${Ae(e) ? e : String(e) || e.constructor.name}\nExpected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
function ia(e) {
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
function aa(e) {
	return ia(oa(e));
}
function oa(e) {
	let { h: t, s: n, l: r, a: i } = e, a = r + n * Math.min(r, 1 - r);
	return {
		h: t,
		s: a === 0 ? 0 : 2 - 2 * r / a,
		v: a,
		a: i
	};
}
function sa(e) {
	e = ca(e);
	let [t, n, r, i] = bi(e, 2).map((e) => parseInt(e, 16));
	return i = xe(i) ? i / 255 : i, {
		r: t,
		g: n,
		b: r,
		a: i
	};
}
function ca(e) {
	return e.startsWith("#") && (e = e.slice(1)), e = e.replace(/([^0-9a-f])/gi, "F"), (e.length === 3 || e.length === 4) && (e = e.split("").map((e) => e + e).join("")), e.length !== 6 && (e = yi(yi(e, 6), 8, "F")), e;
}
function la(e) {
	let t = Math.abs(Qi(ra(0), ra(e)));
	return Math.abs(Qi(ra(0xffffff), ra(e))) > Math.min(t, 50);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/getCurrentInstance.js
function ua(e, t) {
	let n = h();
	if (!n) throw Error(`[Vuetify] ${e} ${t || "must be called from inside a setup function"}`);
	return n;
}
function da(e = "composables") {
	let t = ua(e).type;
	return Ci(t?.aliasName || t?.name);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/injectSelf.js
function fa(e, t = ua("injectSelf")) {
	let { provides: n } = t;
	if (n && e in n) return n[e];
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/defaults.js
var pa = Symbol.for("vuetify:defaults"), ma = Symbol.for("vuetify:defaults:root");
function ha() {
	let e = v(pa);
	if (!e) throw Error("[Vuetify] Could not find defaults instance");
	return e;
}
function ga(e, t) {
	let n = ha(), r = v(ma, null), i = ie(e), o = a(() => {
		if (M(t?.disabled)) return n.value;
		let e = M(t?.scoped), a = M(t?.reset), o = M(t?.root);
		if (!i.value && !(e || a || o)) return n.value;
		let s = xi(i.value, { prev: n.value });
		if (e) return s;
		if (a || o) {
			let e = Number(a || 1e400), t = N(o) ? s.prev?.[o] : void 0;
			o && r?.value && (s = r.value);
			for (let t = 0; t <= e && s && "prev" in s; t++) s = s.prev;
			return s && t && (s = xi(xi(s, { prev: s }), t)), s;
		}
		return s.prev ? xi(s.prev, s, void 0, (e, t) => t !== void 0) : s;
	});
	return ne(pa, o), o;
}
function _a(e, t) {
	return e.props && (e.props[t] !== void 0 || e.props[Ci(t)] !== void 0);
}
function va(e = {}, t, n = ha()) {
	let r = ua("useDefaults");
	if (t = t ?? r.type.name ?? r.type.__name, !t) throw Error("[Vuetify] Could not determine component name");
	let i = a(() => n.value?.[e._as ?? t]), o = new Proxy(e, { get(e, t) {
		let a = Reflect.get(e, t);
		if (t === "class" || t === "style") return [i.value?.[t], a].filter((e) => e != null);
		if (_a(r.vnode, t)) return a;
		let o = i.value?.[t];
		if (o !== void 0) return o;
		let s = n.value?.global?.[t];
		return s === void 0 ? a : s;
	} }), s = A();
	_e(() => {
		if (i.value) {
			let e = Object.entries(i.value).filter(([e]) => e.startsWith(e[0].toUpperCase()));
			s.value = e.length ? Object.fromEntries(e) : void 0;
		} else s.value = void 0;
	});
	function c() {
		let e = fa(pa, r);
		ne(pa, a(() => s.value ? xi(e?.value ?? {}, s.value) : e?.value));
	}
	return {
		props: o,
		provideSubDefaults: c
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/defineComponent.js
function ya(e) {
	if (e._setup = e._setup ?? e.setup, !e.name) return ui("The component is missing an explicit name, unable to generate default prop value"), e;
	if (e._setup) {
		e.props = Q(e.props ?? {}, e.name)();
		let t = Object.keys(e.props).filter((e) => e !== "class" && e !== "style");
		e.filterProps = function(e) {
			return gi(e, t);
		}, e.props._as = String, e.setup = function(t, n) {
			let r = ha();
			if (!r.value) return e._setup(t, n);
			let { props: i, provideSubDefaults: a } = va(t, t._as ?? e.name, r), o = e._setup(i, n);
			return a(), o;
		};
	}
	return e;
}
function ba(e = !0) {
	return (t) => (e ? ya : p)(t);
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/deepEqual.js
function xa(e, t, n, r) {
	if (!n || Oi(e) || Oi(t)) return;
	let i = n.get(e);
	if (i) i.set(t, r);
	else {
		let i = /* @__PURE__ */ new WeakMap();
		i.set(t, r), n.set(e, i);
	}
}
function Sa(e, t, n) {
	if (!n || Oi(e) || Oi(t)) return null;
	let r = n.get(e)?.get(t);
	if (ke(r)) return r;
	let i = n.get(t)?.get(e);
	return ke(i) ? i : null;
}
function Ca(e, t, n = /* @__PURE__ */ new WeakMap()) {
	if (e === t) return !0;
	if (e instanceof Date && t instanceof Date && e.getTime() !== t.getTime() || e !== Object(e) || t !== Object(t)) return !1;
	let r = Object.keys(e);
	return r.length === Object.keys(t).length ? Sa(e, t, n) || (xa(e, t, n, !0), r.every((r) => Ca(e[r], t[r], n))) : !1;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/util/useRender.js
function wa(e) {
	let t = ua("useRender");
	t.render = e;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/toggleScope.js
function Ta(e, t) {
	let n;
	function r() {
		n = m(), n.run(() => t.length ? t(() => {
			n?.stop(), r();
		}) : t());
	}
	ge(e, (e) => {
		e && !n ? r() : e || (n?.stop(), n = void 0);
	}, { immediate: !0 }), D(() => {
		n?.stop();
	});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/proxiedModel.js
function Ea(e, t, n, r = (e) => e, i = (e) => e) {
	let o = ua("useProxiedModel"), s = ie(Ce(e[t]) ? n : e[t]), c = Ci(t), l = c !== t;
	function u(e) {
		return Object.hasOwn(o.vnode.props ?? {}, e);
	}
	let d = a(l ? () => (e[t], (u(t) || u(c)) && (u(`onUpdate:${t}`) || u(`onUpdate:${c}`))) : () => (e[t], u(t) && u(`onUpdate:${t}`)));
	Ta(() => !d.value, () => {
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
			let a = i(n), c = le(d.value ? e[t] : s.value);
			c !== a && r(c) !== n && (s.value = a, o?.emit(`update:${t}`, a));
		}
	});
	return Object.defineProperty(f, "externalValue", { get: () => d.value ? e[t] : s.value }), f;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/locale.js
var Da = Symbol.for("vuetify:locale");
function Oa() {
	let e = v(Da);
	if (!e) throw Error("[Vuetify] Could not find injected rtl instance");
	return {
		isRtl: e.isRtl,
		rtlClasses: e.rtlClasses
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/theme.js
var ka = Symbol.for("vuetify:theme"), Aa = Q({ theme: String }, "theme");
function ja(e) {
	ua("provideTheme");
	let t = v(ka, null);
	if (!t) throw Error("Could not find Vuetify theme injection");
	let n = j(() => e.theme ?? t.name.value), r = j(() => t.computedThemes.value[n.value]), i = j(() => t.isDisabled ? void 0 : `${t.prefix}theme--${n.value}`), a = {
		...t,
		name: n,
		current: r,
		themeClasses: i
	};
	return ne(ka, a), a;
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/tag.js
var Ma = Q({ tag: {
	type: [
		String,
		Object,
		Function
	],
	default: "div"
} }, "tag"), Na = Q({
	disabled: Boolean,
	group: Boolean,
	hideOnLeave: Boolean,
	leaveAbsolute: Boolean,
	mode: String,
	origin: String
}, "transition");
function Pa(e, t, i) {
	return ba()({
		name: e,
		props: Na({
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
function Fa(e, t, i = "in-out") {
	return ba()({
		name: e,
		props: {
			mode: {
				type: String,
				default: i
			},
			disabled: {
				type: Boolean,
				default: pi()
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
function Ia(e = "", t = "y") {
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
Pa("fab-transition", "center center", "out-in"), Pa("dialog-bottom-transition"), Pa("dialog-top-transition"), Pa("fade-transition"), Pa("scale-transition"), Pa("scroll-x-transition"), Pa("scroll-x-reverse-transition"), Pa("scroll-y-transition"), Pa("scroll-y-reverse-transition"), Pa("slide-x-transition"), Pa("slide-x-reverse-transition"), Pa("slide-y-transition"), Pa("slide-y-reverse-transition");
var La = Fa("expand-transition", Ia());
Fa("expand-x-transition", Ia("", "x")), Fa("expand-both-transition", Ia("", "both"));
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VDefaultsProvider/VDefaultsProvider.js
var Ra = Q({
	defaults: Object,
	disabled: Boolean,
	reset: [Number, String],
	root: [Boolean, String],
	scoped: Boolean
}, "VDefaultsProvider"), za = ba(!1)({
	name: "VDefaultsProvider",
	props: Ra(),
	setup(e, { slots: t }) {
		let { defaults: n, disabled: r, reset: i, root: a, scoped: o } = ue(e);
		return ga(n, {
			reset: i,
			root: a,
			scoped: o,
			disabled: r
		}), () => t.default?.();
	}
}), Ba = Q({
	height: [Number, String],
	maxHeight: [Number, String],
	maxWidth: [Number, String],
	minHeight: [Number, String],
	minWidth: [Number, String],
	width: [Number, String]
}, "dimension");
function Va(e) {
	return { dimensionStyles: a(() => {
		let t = {}, n = $(e.height), r = $(e.maxHeight), i = $(e.maxWidth), a = $(e.minHeight), o = $(e.minWidth), s = $(e.width);
		return n && (t.height = n), r && (t.maxHeight = r), i && (t.maxWidth = i), a && (t.minHeight = a), o && (t.minWidth = o), s && (t.width = s), t;
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/color.js
function Ha(e) {
	return Ti(() => {
		let { class: t, style: n } = Ga(e);
		return {
			colorClasses: t,
			colorStyles: n
		};
	});
}
function Ua(e) {
	let { colorClasses: t, colorStyles: n } = Ha(() => ({ text: de(e) }));
	return {
		textColorClasses: t,
		textColorStyles: n
	};
}
function Wa(e) {
	return {
		text: N(e.text) ? e.text.replace(/^text-/, "") : e.text,
		background: N(e.background) ? e.background.replace(/^bg-/, "") : e.background
	};
}
function Ga(e) {
	let t = Wa(de(e)), n = [], r = {};
	if (t.background) {
		if ($i(t.background)) {
			if (r.backgroundColor = t.background, !t.text && ea(t.background)) {
				let e = ra(t.background);
				xe(e.a) && e.a !== 1 || n.push(la(e) ? "v-theme-on-dark" : "v-theme-on-light");
			}
		} else n.push(`bg-${t.background}`);
	}
	return t.text && ($i(t.text) ? (r.color = t.text, r.caretColor = t.text) : n.push(`text-${t.text}`)), {
		class: n,
		style: r
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/rounded.js
var Ka = /^-?\d*\.?\d+([a-z%]{0,4})$/i;
function qa(e) {
	return String(e).trim().split(/\s+/);
}
function Ja(e) {
	return e.toLowerCase().match(Ka)?.at(1)?.startsWith("x") === !1;
}
function Ya(e) {
	return typeof e == "string" && !!e && (e.includes("(") || qa(e).every(Ja));
}
var Xa = Q({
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
function Za(e, t = da()) {
	return {
		roundedClasses: a(() => {
			let n = y(e) ? e.value : e.rounded, r = !y(e) && e.tile, i = [];
			if (r || n === !1 || String(n) === "0") i.push("rounded-0");
			else if (n === !0 || n === "") i.push(`${t}--rounded`);
			else if (N(n) && !Ya(n)) for (let e of qa(n)) i.push(`rounded-${e}`);
			return i;
		}),
		roundedStyles: a(() => {
			let t = y(e) ? e.value : e.rounded;
			return (!Ya(t) || String(t) === "0") && (typeof t != "number" || t === 0) ? {} : { borderRadius: $(t) };
		})
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/border.js
var Qa = Q({ border: [
	Boolean,
	Number,
	String
] }, "border");
function $a(e, t = da()) {
	return { borderClasses: a(() => {
		let n = e.border;
		return n === !0 || n === "" ? `${t}--border` : N(n) || n === 0 ? String(n).split(" ").map((e) => `border-${e}`) : [];
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/elevation.js
var eo = Q({
	elevation: {
		type: [Number, String],
		validator: (e) => parseInt(e) >= 0
	},
	hoverElevation: {
		type: [Number, String],
		validator: (e) => parseInt(e) >= 0
	}
}, "elevation");
function to(e) {
	return { elevationClasses: j(() => {
		let t = y(e) ? e.value : e.elevation, n = y(e) ? null : e.hoverElevation;
		return [...Ae(t) ? [] : [`elevation-${parseInt(t)}`], ...Ae(n) ? [] : [`hover-elevation-${parseInt(n)}`]];
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/location.js
var no = {
	center: "center",
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, ro = Q({ location: String }, "location");
function io(e, t = !1, n) {
	let { isRtl: r } = Oa();
	return { locationStyles: a(() => {
		if (!e.location) return {};
		let { side: i, align: a } = ji(e.location.split(" ").length > 1 ? e.location : `${e.location} center`, r.value);
		function o(e) {
			return n ? n(e) : 0;
		}
		let s = {};
		return i !== "center" && (t ? s[no[i]] = `calc(100% - ${o(i)}px)` : s[i] = 0), a === "center" ? (i === "center" ? s.top = s.left = "50%" : s[{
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
		}[i]) : t ? s[no[a]] = `calc(100% - ${o(a)}px)` : s[a] = 0, s;
	}) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/density.js
var ao = [
	null,
	"default",
	"comfortable",
	"compact"
], oo = Q({ density: {
	type: String,
	default: "default",
	validator: (e) => ao.includes(e)
} }, "density");
function so(e, t = da()) {
	return { densityClasses: j(() => `${t}--density-${e.density}`) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/size.js
var co = [
	"x-small",
	"small",
	"default",
	"large",
	"x-large"
], lo = Q({ size: {
	type: [String, Number],
	default: "default"
} }, "size");
function uo(e, t = da()) {
	return Ti(() => {
		let n = e.size, r, i;
		return Ei(co, n) ? r = `${t}--size-${n}` : n && (i = {
			width: $(n),
			height: $(n)
		}), {
			sizeClasses: r,
			sizeStyles: i
		};
	});
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/variant.js
var fo = [
	"elevated",
	"flat",
	"tonal",
	"outlined",
	"text",
	"plain"
];
function po(t, n) {
	return l(e, null, [t && l("span", {
		key: "overlay",
		class: C(`${n}__overlay`)
	}, null), l("span", {
		key: "underlay",
		class: C(`${n}__underlay`)
	}, null)]);
}
var mo = Q({
	color: String,
	variant: {
		type: String,
		default: "elevated",
		validator: (e) => fo.includes(e)
	}
}, "variant");
function ho(e, t = da()) {
	let n = j(() => {
		let { variant: n } = de(e);
		return `${t}--variant-${n}`;
	}), { colorClasses: r, colorStyles: i } = Ha(() => {
		let { variant: t, color: n } = de(e);
		return { [["elevated", "flat"].includes(t) ? "background" : "text"]: n };
	});
	return {
		colorClasses: r,
		colorStyles: i,
		variantClasses: n
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VBtnGroup/VBtnGroup.js
var go = Q({
	baseColor: String,
	connected: Boolean,
	divided: Boolean,
	direction: {
		type: String,
		default: "horizontal"
	},
	...Qa(),
	...li(),
	...oo(),
	...eo(),
	...Xa(),
	...lo({ size: void 0 }),
	...Ma(),
	...Aa(),
	...mo()
}, "VBtnGroup"), _o = ba()({
	name: "VBtnGroup",
	props: go(),
	setup(e, { slots: t }) {
		let { themeClasses: n } = ja(e), { densityClasses: r } = so(e), { borderClasses: i } = $a(e), { elevationClasses: a } = to(e), { roundedClasses: o, roundedStyles: s } = Za(e);
		ga({ VBtn: {
			height: j(() => e.direction === "horizontal" && e.size == null ? "auto" : null),
			baseColor: j(() => e.baseColor),
			color: j(() => e.color),
			density: j(() => e.density),
			flat: !0,
			size: j(() => e.size),
			variant: j(() => e.variant)
		} }), wa(() => f(e.tag, {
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
}), vo = Q({
	modelValue: {
		type: null,
		default: void 0
	},
	multiple: Boolean,
	mandatory: [Boolean, String],
	max: Number,
	selectedClass: String,
	disabled: Boolean
}, "group"), yo = Q({
	value: null,
	disabled: Boolean,
	selectedClass: String
}, "group-item");
function bo(e, t, n = !0) {
	let r = ua("useGroupItem");
	if (!r) throw Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
	let i = fe();
	ne(Symbol.for(`${t.description}:id`), i);
	let o = v(t, null);
	if (!o) {
		if (!n) return o;
		throw Error(`[Vuetify] Could not find useGroup injection with symbol ${t.description}`);
	}
	let s = j(() => e.value), c = a(() => !!(o.disabled.value || e.disabled));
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
function xo(e, t) {
	let n = !1, r = re([]), i = Ea(e, "modelValue", [], (e) => Ce(e) ? [] : Co(r, De(e) ? [null] : _i(e)), (t) => {
		let n = wo(r, t);
		return e.multiple ? n : n[0];
	}), a = ua("useGroup");
	function o(e, n) {
		let i = e, o = wi(Symbol.for(`${t.description}:id`), a?.vnode).indexOf(n);
		Ce(M(i.value)) && (i.value = o, i.useIndexAsValue = !0), o > -1 ? r.splice(o, 0, i) : r.push(i);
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
	}), te(() => {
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
		if (e.multiple && ui("This method is not supported when using \"multiple\" prop"), i.value.length) {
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
		disabled: j(() => e.disabled),
		prev: () => u(r.length - 1),
		next: () => u(1),
		isSelected: (e) => i.value.includes(e),
		selectedClass: j(() => e.selectedClass),
		items: j(() => r),
		getItemIndex: (e) => So(r, e)
	};
	return ne(t, d), d;
}
function So(e, t) {
	let n = Co(e, [t]);
	return n.length ? e.findIndex((e) => e.id === n[0]) : -1;
}
function Co(e, t) {
	let n = [];
	return t.forEach((t) => {
		let r = e.find((e) => Ca(t, e.value)), i = e[t];
		Ce(r?.value) ? i?.useIndexAsValue && n.push(i.id) : n.push(r.id);
	}), n;
}
function wo(e, t) {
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
var To = Symbol.for("vuetify:v-btn-toggle"), Eo = Q({
	...go(),
	...vo()
}, "VBtnToggle");
ba()({
	name: "VBtnToggle",
	props: Eo(),
	emits: { "update:modelValue": (e) => !0 },
	setup(e, { slots: t }) {
		let { isSelected: n, next: r, prev: i, select: a, selected: o } = xo(e, To);
		return wa(() => {
			let s = _o.filterProps(e);
			return f(_o, x({ class: [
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
var Do = [
	String,
	Function,
	Object,
	Array
], Oo = Symbol.for("vuetify:icons"), ko = Q({
	icon: { type: Do },
	tag: {
		type: [
			String,
			Object,
			Function
		],
		required: !0
	}
}, "icon"), Ao = ba()({
	name: "VComponentIcon",
	props: ko(),
	setup(e, { slots: t }) {
		return () => {
			let n = e.icon;
			return f(e.tag, null, { default: () => [e.icon ? f(n, null, null) : t.default?.()] });
		};
	}
}), jo = ya({
	name: "VSvgIcon",
	inheritAttrs: !1,
	props: ko(),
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
ya({
	name: "VLigatureIcon",
	props: ko(),
	setup(e) {
		return () => f(e.tag, null, { default: () => [e.icon] });
	}
}), ya({
	name: "VClassIcon",
	props: ko(),
	setup(e) {
		return () => f(e.tag, { class: C(e.icon) }, null);
	}
});
var Mo = (e) => {
	let t = v(Oo);
	if (!t) throw Error("Missing Vuetify Icons provide!");
	return { iconData: a(() => {
		let n = de(e);
		if (!n) return { component: Ao };
		let r = n;
		if (N(r) && (r = r.trim(), r.startsWith("$") && (r = t.aliases?.[r.slice(1)])), r || ui(`Could not find aliased icon "${n}"`), Array.isArray(r)) return {
			component: jo,
			icon: r
		};
		if (!N(r)) return {
			component: Ao,
			icon: r
		};
		let i = Object.keys(t.sets).find((e) => N(r) && r.startsWith(`${e}:`)), a = i ? r.slice(i.length + 1) : r;
		return {
			component: t.sets[i ?? t.defaultSet].component,
			icon: a
		};
	}) };
}, No = Q({
	color: String,
	disabled: Boolean,
	start: Boolean,
	end: Boolean,
	icon: Do,
	opacity: [String, Number],
	...li(),
	...lo(),
	...Ma({ tag: "i" }),
	...Aa()
}, "VIcon"), Po = ba()({
	name: "VIcon",
	props: No(),
	setup(e, { attrs: n, slots: r }) {
		let i = A(), { themeClasses: a } = ja(e), { iconData: o } = Mo(() => i.value || e.icon), { sizeClasses: s } = uo(e), { textColorClasses: c, textColorStyles: l } = Ua(() => e.color);
		return wa(() => {
			let u = r.default?.();
			u && (i.value = Si(u).filter((e) => e.type === t && e.children && N(e.children))[0]?.children);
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
						fontSize: $(e.size),
						height: $(e.size),
						width: $(e.size)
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
function Fo(e) {
	return Math.round(e * 1e3) / 1e3;
}
function Io(e) {
	return e > 10 && e < 95;
}
function Lo(e, t, n, r) {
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
	return `M ${Fo(s.x)} ${Fo(s.y)}` + Ee(i + 4).map((e) => {
		let t = o(e), n = o(e + 1);
		return ` C ${Fo(t.x + t.dx)} ${Fo(t.y + t.dy)} ${Fo(n.x - n.dx)} ${Fo(n.y - n.dy)} ${Fo(n.x)} ${Fo(n.y)}`;
	}).join("");
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/reveal.js
var Ro = Q({ reveal: {
	type: [Boolean, Object],
	default: !1
} }, "reveal");
function zo(e) {
	let t = j(() => Te(e.reveal) ? Math.max(0, Number(e.reveal.duration ?? 900)) : 900), n = A(e.reveal ? "initial" : "disabled");
	return E(async () => {
		e.reveal && (n.value = "initial", await new Promise((e) => requestAnimationFrame(e)), n.value = "pending", await new Promise((e) => setTimeout(e, t.value)), n.value = "done");
	}), {
		duration: t,
		state: n
	};
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/components/VProgressCircular/VProgressCircular.js
var Bo = 1.6, Vo = 15, Ho = 4, Uo = Q({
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
	...li(),
	...Ro(),
	...lo(),
	...Ma({ tag: "div" }),
	...Aa()
}, "VProgressCircular"), Wo = ba()({
	name: "VProgressCircular",
	props: Uo(),
	setup(t, { slots: n }) {
		let r = 2 * Math.PI * 20, i = A(), { themeClasses: o } = ja(t), { sizeClasses: s, sizeStyles: c } = uo(t), { textColorClasses: u, textColorStyles: d } = Ua(() => t.color), { textColorClasses: p, textColorStyles: m } = Ua(() => t.bgColor), { width: h } = oi(i), { isIntersecting: g } = ci(i), { state: _, duration: v } = zo(t), y = j(() => _.value === "initial" ? 0 : vi(parseFloat(t.modelValue), 0, 100)), b = j(() => Number(t.width)), x = j(() => t.transition === !1 ? void 0 : $(Te(t.transition) ? t.transition.duration : void 0, "ms")), S = j(() => c.value ? Number(t.size) : h.value ? h.value : Math.max(b.value, 32)), T = j(() => 20 / (1 - b.value / S.value) * 2), E = j(() => b.value / S.value * T.value), D = j(() => {
			let e = (100 - y.value) / 100 * r;
			return t.rounded && y.value > 0 && y.value < 100 ? $(Math.min(r - .01, e + E.value)) : $(e);
		}), ee = a(() => {
			let e = Number(t.rotate);
			return t.rounded ? e + E.value / 2 / r * 360 : e;
		}), te = j(() => t.shape === "wavy"), O = a(() => {
			if (t.variant !== "split" && !te.value) return;
			let e = T.value / S.value, n = te.value && (t.indeterminate || Io(y.value)) ? Bo * e : 0, i = Math.max(3, Math.floor(r / (Vo * e))), a = T.value / 2, o = "A 20 20 0 1 1", s = t.rounded || te.value;
			return {
				waves: i,
				linecap: s ? "round" : "butt",
				gap: (Ho * e + (s ? E.value : 0)) / r * 100,
				track: `M ${a + 20} ${a}` + ` ${o} ${a - 20} ${a} ${o} ${a + 20} ${a}`.repeat(2),
				wave: Lo(a, 20 - n, n, i)
			};
		});
		return wa(() => f(t.tag, {
			ref: i,
			class: C([
				"v-progress-circular",
				{
					"v-progress-circular--indeterminate": !!t.indeterminate,
					"v-progress-circular--visible": g.value,
					"v-progress-circular--variant-split": t.variant === "split",
					"v-progress-circular--shape-wavy": te.value,
					"v-progress-circular--disable-shrink": t.indeterminate && (t.indeterminate === "disable-shrink" || pi()),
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
			style: { transform: `rotate(calc(-90deg + ${ee.value}deg))` },
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${T.value} ${T.value}`
		}, [O.value ? l("g", {
			class: "v-progress-circular__split",
			style: {
				"--v-progress-circular-value": y.value,
				"--v-progress-circular-stroke": $(E.value),
				"--v-progress-circular-waves": O.value.waves,
				"--v-progress-circular-gap": O.value.gap
			}
		}, [l("path", {
			class: C([
				"v-progress-circular__underlay",
				"v-progress-circular__track",
				p.value
			]),
			style: w(m.value),
			d: O.value.track,
			pathLength: "200",
			"stroke-linecap": O.value.linecap
		}, null), l("path", {
			class: "v-progress-circular__wave",
			style: { d: `path("${O.value.wave}")` },
			d: O.value.wave,
			pathLength: 100 + 100 / O.value.waves,
			"stroke-linecap": O.value.linecap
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
			"stroke-dashoffset": D.value,
			"stroke-linecap": t.rounded ? "round" : void 0
		}, null)])]), n.default && l("div", { class: "v-progress-circular__content" }, [n.default({ value: y.value })])] })), {};
	}
}), Go = Q({ loading: [Boolean, String] }, "loader");
function Ko(e, t = da()) {
	return { loaderClasses: j(() => ({ [`${t}--loading`]: e.loading })) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/position.js
var qo = [
	"static",
	"relative",
	"fixed",
	"absolute",
	"sticky"
], Jo = Q({ position: {
	type: String,
	validator: /* istanbul ignore next */ (e) => qo.includes(e)
} }, "position");
function Yo(e, t = da()) {
	return { positionClasses: j(() => e.position ? `${t}--${e.position}` : void 0) };
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/router.js
function Xo() {
	let e = ua("useRoute");
	return a(() => e?.proxy?.$route);
}
function Zo(e, t) {
	let n = se("RouterLink"), r = j(() => !!(e.href || e.to)), i = a(() => r?.value || Di(t, "click") || Di(e, "click"));
	if (N(n) || !("useLink" in n)) {
		let t = j(() => e.href);
		return {
			isLink: r,
			isRouterLink: j(() => !1),
			isClickable: i,
			href: t,
			linkProps: re({ href: t }),
			route: j(() => void 0),
			navigate: j(() => void 0)
		};
	}
	let o = n.useLink({
		to: j(() => e.to || ""),
		replace: j(() => e.replace)
	}), s = a(() => e.to ? o : void 0), c = Xo(), l = a(() => s.value ? c.value && c.value.matched.length === 0 && c.value.name == null ? s.value.isExactActive?.value ?? !1 : e.exact ? c.value ? s.value.isExactActive?.value && Ca(s.value.route.value.query, c.value.query) : s.value.isExactActive?.value ?? !1 : s.value.isActive?.value ?? !1 : !1), u = a(() => e.to ? s.value?.route.value.href : e.href);
	return {
		isLink: r,
		isRouterLink: j(() => !!e.to),
		isClickable: i,
		isActive: l,
		route: j(() => s.value?.route.value),
		navigate: j(() => s.value?.navigate),
		href: u,
		linkProps: re({
			href: u,
			"aria-current": j(() => l.value ? "page" : void 0),
			"aria-disabled": j(() => e.disabled && r.value ? "true" : void 0),
			tabindex: j(() => e.disabled && r.value ? "-1" : void 0)
		})
	};
}
var Qo = Q({
	href: String,
	replace: Boolean,
	to: [String, Object],
	exact: Boolean
}, "router");
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/composables/selectLink.js
function $o(e, t) {
	ge(() => e.isActive?.value, (n) => {
		e.isLink.value && ke(n) && t && S(() => {
			t(n);
		});
	}, { immediate: !0 });
}
// node_modules/.pnpm/vuetify@4.3.6_vue@3.5.47/node_modules/vuetify/lib/directives/ripple/index.js
var es = Symbol("rippleStop"), ts = 80;
function ns(e, t) {
	e.style.transform = t, e.style.webkitTransform = t;
}
function rs(e) {
	return e.constructor.name === "TouchEvent";
}
function is(e) {
	return e.constructor.name === "KeyboardEvent";
}
var as = (e, t, n = {}) => {
	let r = 0, i = 0;
	if (!is(e)) {
		let n = new Ni(t), a = rs(e) ? e.touches[e.touches.length - 1] : e, o = Pi([a.clientX, a.clientY]);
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
}, os = {
	show(e, t, n = {}) {
		if (!t?._ripple?.enabled) return;
		let r = document.createElement("span"), i = document.createElement("span");
		r.appendChild(i), r.className = "v-ripple__container", n.class && (r.className += ` ${n.class}`);
		let { radius: a, scale: o, x: s, y: c, centerX: l, centerY: u } = as(e, t, n), d = `${a * 2}px`;
		i.className = "v-ripple__animation", i.style.width = d, i.style.height = d, t.appendChild(r);
		let f = window.getComputedStyle(t);
		f && f.position === "static" && (t.style.position = "relative", t.dataset.previousPosition = "static"), i.classList.add("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--visible"), ns(i, `translate(${s}, ${c}) scale3d(${o},${o},${o})`), i.dataset.activated = String(performance.now()), requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				i.classList.remove("v-ripple__animation--enter"), i.classList.add("v-ripple__animation--in"), ns(i, `translate(${l}, ${u}) scale3d(1,1,1)`);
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
function ss(e) {
	return e === void 0 || !!e;
}
function cs(e) {
	let t = {}, n = e.currentTarget;
	if (!(!n?._ripple || n._ripple.touched || e[es])) {
		if (e[es] = !0, rs(e)) n._ripple.touched = !0, n._ripple.isTouch = !0;
		else if (n._ripple.isTouch) return;
		if (t.center = n._ripple.centered || is(e), n._ripple.class && (t.class = n._ripple.class), rs(e)) {
			if (n._ripple.showTimerCommit) return;
			n._ripple.showTimerCommit = () => {
				os.show(e, n, t);
			}, n._ripple.showTimer = window.setTimeout(() => {
				n?._ripple?.showTimerCommit && (n._ripple.showTimerCommit(), n._ripple.showTimerCommit = null);
			}, ts);
		} else os.show(e, n, t);
	}
}
function ls(e) {
	e[es] = !0;
}
function us(e) {
	let t = e.currentTarget;
	t?._ripple && (window.clearTimeout(t._ripple.showTimer), e.type === "touchend" && t._ripple.showTimerCommit ? (t._ripple.showTimerCommit(), t._ripple.showTimerCommit = null, t._ripple.showTimer = window.setTimeout(() => {
		us(e);
	})) : (window.setTimeout(() => {
		t._ripple && (t._ripple.touched = !1);
	}), os.hide(t)));
}
function ds(e) {
	let t = e.currentTarget;
	t?._ripple && (t._ripple.showTimerCommit && (t._ripple.showTimerCommit = null), window.clearTimeout(t._ripple.showTimer));
}
var fs = !1;
function ps(e, t) {
	!fs && t.includes(e.key) && (fs = !0, cs(e));
}
function ms(e) {
	fs = !1, us(e);
}
function hs(e) {
	fs && (fs = !1, us(e));
}
function gs(e, t, n) {
	let { value: r, modifiers: i } = t, a = ss(r);
	a || os.hide(e), e._ripple = e._ripple ?? {}, e._ripple.enabled = a, e._ripple.centered = i.center, e._ripple.circle = i.circle;
	let o = Te(r) ? r : {};
	o.class && (e._ripple.class = o.class);
	let s = o.keys ?? ["Enter", "Space"];
	if (e._ripple.keyDownHandler = (e) => ps(e, s), a && !n) {
		if (i.stop) {
			e.addEventListener("touchstart", ls, { passive: !0 }), e.addEventListener("mousedown", ls);
			return;
		}
		e.addEventListener("touchstart", cs, { passive: !0 }), e.addEventListener("touchend", us, { passive: !0 }), e.addEventListener("touchmove", ds, { passive: !0 }), e.addEventListener("touchcancel", us), e.addEventListener("mousedown", cs), e.addEventListener("mouseup", us), e.addEventListener("mouseleave", us), e.addEventListener("keydown", e._ripple.keyDownHandler), e.addEventListener("keyup", ms), e.addEventListener("blur", hs), e.addEventListener("dragstart", us, { passive: !0 });
	} else !a && n && _s(e);
}
function _s(e) {
	e.removeEventListener("touchstart", ls), e.removeEventListener("mousedown", ls), e.removeEventListener("touchstart", cs), e.removeEventListener("touchend", us), e.removeEventListener("touchmove", ds), e.removeEventListener("touchcancel", us), e.removeEventListener("mousedown", cs), e.removeEventListener("mouseup", us), e.removeEventListener("mouseleave", us), e._ripple?.keyDownHandler && e.removeEventListener("keydown", e._ripple.keyDownHandler), e.removeEventListener("keyup", ms), e.removeEventListener("blur", hs), e.removeEventListener("dragstart", us);
}
function vs(e, t) {
	gs(e, t, !1);
}
function ys(e) {
	_s(e), delete e._ripple;
}
function bs(e, t) {
	t.value !== t.oldValue && gs(e, t, ss(t.oldValue));
}
var xs = {
	mounted: vs,
	unmounted: ys,
	updated: bs
}, Ss = Q({
	active: {
		type: Boolean,
		default: void 0
	},
	activeColor: String,
	baseColor: String,
	symbol: {
		type: null,
		default: To
	},
	flat: Boolean,
	icon: [
		Boolean,
		String,
		Function,
		Object
	],
	prependIcon: Do,
	appendIcon: Do,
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
	...Qa(),
	...li(),
	...oo(),
	...Ba(),
	...eo(),
	...yo(),
	...Go(),
	...ro(),
	...Jo(),
	...Xa(),
	...Qo(),
	...lo(),
	...Ma({ tag: "button" }),
	...Aa(),
	...mo({ variant: "elevated" })
}, "VBtn"), Cs = ba()({
	name: "VBtn",
	props: Ss(),
	emits: { "group:selected": (e) => !0 },
	setup(e, { attrs: t, slots: n }) {
		let { themeClasses: r } = ja(e), { borderClasses: i } = $a(e), { densityClasses: o } = so(e), { dimensionStyles: s } = Va(e), { elevationClasses: c } = to(e), { loaderClasses: u } = Ko(e), { locationStyles: d } = io(e), { positionClasses: p } = Yo(e), { roundedClasses: m, roundedStyles: h } = Za(e), { sizeClasses: g, sizeStyles: _ } = uo(e), v = bo(e, e.symbol, !1), y = Zo(e, t), b = a(() => e.active === void 0 ? y.isRouterLink.value ? y.isActive?.value : v?.isSelected.value : e.active), S = j(() => b.value ? e.activeColor ?? e.color : e.color), { colorClasses: C, colorStyles: w, variantClasses: T } = ho(a(() => ({
			color: v?.isSelected.value && (!y.isLink.value || y.isActive?.value) || !v || y.isActive?.value ? S.value ?? e.baseColor : e.baseColor,
			variant: e.variant
		}))), E = a(() => v?.disabled.value || e.disabled), D = j(() => e.variant === "elevated" && !(e.disabled || e.flat || e.border)), ee = a(() => {
			if (e.value !== void 0 && typeof e.value != "symbol") return Object(e.value) === e.value ? JSON.stringify(e.value, null, 0) : e.value;
		});
		function te(e) {
			E.value || y.isLink.value && (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || t.target === "_blank") || (y.isRouterLink.value ? y.navigate.value?.(e) : v?.toggle());
		}
		return $o(y, v?.select), wa(() => {
			let t = y.isLink.value ? "a" : e.tag, a = !!(e.prependIcon || n.prepend), S = !!(e.appendIcon || n.append), O = !!(e.icon && e.icon !== !0);
			return ye(f(t, x(y.linkProps, {
				type: t === "a" ? void 0 : "button",
				class: [
					"v-btn",
					v?.selectedClass.value,
					{
						"v-btn--active": b.value,
						"v-btn--block": e.block,
						"v-btn--disabled": E.value,
						"v-btn--elevated": D.value,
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
				onClick: te,
				value: t === "a" ? void 0 : ee.value
			}), { default: () => [
				po(!0, "v-btn"),
				!e.icon && a && l("span", {
					key: "prepend",
					class: "v-btn__prepend"
				}, [n.prepend ? f(za, {
					key: "prepend-defaults",
					disabled: !e.prependIcon,
					defaults: { VIcon: { icon: e.prependIcon } }
				}, n.prepend) : f(Po, {
					key: "prepend-icon",
					icon: e.prependIcon
				}, null)]),
				l("span", {
					class: "v-btn__content",
					"data-no-activator": ""
				}, [!n.default && O ? f(Po, {
					key: "content-icon",
					icon: e.icon
				}, null) : f(za, {
					key: "content-defaults",
					disabled: !O,
					defaults: { VIcon: { icon: e.icon } }
				}, { default: () => [n.default?.() ?? ce(e.text)] })]),
				!e.icon && S && l("span", {
					key: "append",
					class: "v-btn__append"
				}, [n.append ? f(za, {
					key: "append-defaults",
					disabled: !e.appendIcon,
					defaults: { VIcon: { icon: e.appendIcon } }
				}, n.append) : f(Po, {
					key: "append-icon",
					icon: e.appendIcon
				}, null)]),
				!!e.loading && l("span", {
					key: "loader",
					class: "v-btn__loader"
				}, [n.loader?.() ?? f(Wo, {
					color: ke(e.loading) ? void 0 : e.loading,
					indeterminate: !0,
					width: "2"
				}, null)])
			] }), [[
				xs,
				!E.value && e.ripple,
				"",
				{ center: !!e.icon }
			]]);
		}), { group: v };
	}
}), ws = { transform: "rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1))" }, Ts = {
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
}, Es = {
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
}, Ds = {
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
		let t = a(() => e.faIcon?.prefix || e.type), n = a(() => parseInt(e.rotate, 10)), r = a(() => Ts[t.value] || Ts.default), i = a(() => parseInt(e.size, 10) || r.value.size), o = a(() => e.faIcon ? `0 0 ${e.faIcon.icon[0]} ${e.faIcon.icon[1]}` : !1), s = a(() => o.value || e.viewbox || r.value.viewbox), c = a(() => {
			if (e.noStyles !== !0) return {
				...ws,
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
		}, [g(Es, {
			path: e.path,
			type: t.value,
			pathString: l.value
		})]);
	}
};
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/eq.mjs
function Os(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isLength.mjs
function ks(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function As(e) {
	return e != null && typeof e != "function" && ks(e.length);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isSymbol.mjs
function js(e) {
	return typeof e == "symbol" || e instanceof Symbol;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/baseToString.mjs
function Ms(e) {
	if (typeof e == "string") return e;
	if (Array.isArray(e)) {
		let t = "";
		for (let n = 0; n < e.length; n++) n > 0 && (t += ","), t += Ms(e[n]);
		return t;
	}
	if (js(e)) return e.toString();
	let t = e + "";
	return t === "0" && Object.is(Number(e), -0) ? "-0" : t;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/toString.mjs
function Ns(e) {
	return e == null ? "" : Ms(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/toKey.mjs
function Ps(e) {
	var t;
	return typeof e == "string" || typeof e == "symbol" ? e : Object.is(e == null || (t = e.valueOf) == null ? void 0 : t.call(e), -0) ? "-0" : String(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/toPath.mjs
function Fs(e) {
	if (Array.isArray(e)) return e.map(Ps);
	if (typeof e == "symbol") return [e];
	e = Ns(e);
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
function Is(e) {
	return e === "__proto__";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var Ls = Object.prototype.hasOwnProperty;
function Rs(e, t) {
	return Ls.call(e, t);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/isDeepKey.mjs
var zs = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function Bs(e) {
	switch (typeof e) {
		case "number":
		case "symbol": return !1;
		case "string": return e === "" || e.startsWith(".") || e.endsWith(".") ? !1 : zs.test(e);
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/get.mjs
function Vs(e, t, n) {
	if (e == null) return n;
	switch (typeof t) {
		case "string": {
			if (Is(t)) return n;
			let r = e[t];
			return r === void 0 ? Bs(t) && !Rs(e, t) ? Vs(e, Fs(t), n) : n : r;
		}
		case "number":
		case "symbol": {
			typeof t == "number" && (t = Ps(t));
			let r = e[t];
			return r === void 0 ? n : r;
		}
		default: {
			if (Array.isArray(t)) return Hs(e, t, n);
			if (t = Object.is(t?.valueOf(), -0) ? "-0" : String(t), Is(t)) return n;
			let r = e[t];
			return r === void 0 ? n : r;
		}
	}
}
function Hs(e, t, n) {
	if (t.length === 0) return n;
	let r = e;
	for (let e = 0; e < t.length; e++) {
		if (r == null || Is(t[e])) return n;
		r = r[t[e]];
	}
	return r === void 0 ? n : r;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/property.mjs
function Us(e) {
	return function(t) {
		return Vs(t, e);
	};
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isObject.mjs
function Ws(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function Gs(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function Ks(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var qs = "[object RegExp]", Js = "[object String]", Ys = "[object Number]", Xs = "[object Boolean]", Zs = "[object Arguments]", Qs = "[object Symbol]", $s = "[object Date]", ec = "[object Map]", tc = "[object Set]", nc = "[object Array]", rc = "[object ArrayBuffer]", ic = "[object Object]", ac = "[object DataView]", oc = "[object Uint8Array]", sc = "[object Uint8ClampedArray]", cc = "[object Uint16Array]", lc = "[object Uint32Array]", uc = "[object Int8Array]", dc = "[object Int16Array]", fc = "[object Int32Array]", pc = "[object Float32Array]", mc = "[object Float64Array]";
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isMatchWith.mjs
function hc(e, t, n) {
	return typeof n == "function" ? gc(e, t, function e(t, r, i, a, o, s) {
		let c = n(t, r, i, a, o, s);
		return c === void 0 ? gc(t, r, e, s, !1) : !!c;
	}, /* @__PURE__ */ new Map(), !0) : hc(e, t, () => void 0);
}
function gc(e, t, n, r, i = !1) {
	if (t === e) return !0;
	switch (typeof t) {
		case "object": return _c(e, t, n, r, i);
		case "function": return Object.keys(t).length > 0 ? gc(e, Object.assign({}, t), n, r, i) : Os(e, t);
		default: return Ws(e) && i ? typeof t != "string" || t === "" : Os(e, t);
	}
}
function _c(e, t, n, r, i = !1) {
	if (t == null) return !0;
	if (Array.isArray(t)) return yc(e, t, n, r);
	if (t instanceof Map) return vc(e, t, n, r);
	if (t instanceof Set) return bc(e, t, n, r);
	let a = Object.keys(t);
	if (e == null) return i && a.length === 0;
	if (i) Gs(e) && (e = Object(e));
	else {
		if (Ks(t) === "[object Error]") return Ks(e) === "[object Error]" && e.name === t.name && e.message === t.message;
		let n = Ks(e);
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
function vc(e, t, n, r) {
	if (t.size === 0) return !0;
	if (!(e instanceof Map)) return !1;
	for (let [i, a] of t.entries()) if (n(e.get(i), a, i, e, t, r) === !1) return !1;
	return !0;
}
function yc(e, t, n, r) {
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
function bc(e, t, n, r) {
	return t.size === 0 || e instanceof Set && yc([...e], [...t], n, r);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isMatch.mjs
function xc(e, t) {
	return hc(e, t, () => void 0);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/_internal/globalThis.mjs
var Sc = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function Cc(e) {
	return Sc.Buffer !== void 0 && Sc.Buffer.isBuffer(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
function wc(e) {
	return Cc(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function Tc(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function Ec(e) {
	return Tc(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function Dc(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function Oc(e, t) {
	return kc(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function kc(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (Gs(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = kc(e[a], a, n, r, i);
		return Rs(e, "index") && (t.index = e.index), Rs(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, kc(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(kc(e, void 0, n, r, i));
		}), t;
	}
	if (wc(e)) return e.subarray();
	if (Ec(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = kc(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), Ac(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), Ac(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), Ac(t, e, n, r, i), t;
	}
	let a = Ks(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case Ys:
		case Js:
		case Xs: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), Ac(t, e, n, r, i), t;
		}
		case Zs: {
			let t = {};
			return r.set(e, t), Ac(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && jc(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), Ac(t, e, n, r, i), t;
	}
	return e;
}
function Ac(e, t, n, r, i) {
	let a = [...Object.keys(t), ...Dc(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = kc(t[s], s, n, r, i));
	}
}
function jc(e) {
	switch (e) {
		case Zs:
		case nc:
		case rc:
		case ac:
		case Xs:
		case $s:
		case pc:
		case mc:
		case uc:
		case dc:
		case fc:
		case ec:
		case Ys:
		case ic:
		case qs:
		case tc:
		case Js:
		case Qs:
		case oc:
		case sc:
		case cc:
		case lc: return !0;
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function Mc(e) {
	return Oc(e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/matches.mjs
function Nc(e) {
	return e = Mc(e), (t) => xc(t, e);
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function Pc(e) {
	return typeof e == "object" && !!e && Ks(e) === "[object Arguments]";
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/_internal/isIndex.mjs
var Fc = /^(?:0|[1-9]\d*)$/;
function Ic(e, t = 2 ** 53 - 1) {
	switch (typeof e) {
		case "number": return Number.isInteger(e) && e >= 0 && e < t;
		case "symbol": return !1;
		case "string": return Fc.test(e);
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/object/has.mjs
function Lc(e, t) {
	let n;
	if (n = Array.isArray(t) ? t : typeof t == "string" && Bs(t) && !(t in Object(e)) ? Fs(t) : [t], n.length === 0) return !1;
	let r = e;
	for (let e = 0; e < n.length; e++) {
		let t = Ps(n[e]);
		if ((r == null || !Rs(r, t)) && !((Array.isArray(r) || Pc(r)) && Ic(t) && Number(t) < r.length)) return !1;
		r = r[t];
	}
	return !0;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/predicate/matchesProperty.mjs
function Rc(e, t) {
	switch (typeof e) {
		case "object":
			Object.is(e?.valueOf(), -0) && (e = "-0");
			break;
		case "number": e = Ps(e);
	}
	return t = Mc(t), function(n) {
		let r = Vs(n, e);
		return r === void 0 ? Lc(n, e) : t === void 0 ? r === void 0 : xc(r, t);
	};
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/function/identity.mjs
function zc(e) {
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/util/iteratee.mjs
function Bc(e) {
	if (e == null) return zc;
	switch (typeof e) {
		case "function": return e;
		case "object": return Array.isArray(e) && e.length === 2 ? Rc(e[0], e[1]) : Nc(e);
		default: return Us(e);
	}
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/math/range.mjs
function Vc(e, t, n = 1) {
	if (t ?? (t = e, e = 0), !Number.isInteger(n) || n === 0) throw Error("The step value must be a non-zero integer.");
	let r = Math.max(Math.ceil((t - e) / n), 0), i = Array(r);
	for (let t = 0; t < r; t++) i[t] = e + t * n;
	return i;
}
// node_modules/.pnpm/es-toolkit@1.53.2/node_modules/es-toolkit/dist/compat/array/reduce.mjs
function Hc(e, t = zc, n) {
	let r = arguments.length >= 3;
	if (!e) return n;
	t = Bc(t);
	let i, a = 0;
	As(e) ? (i = Vc(0, e.length), !r && e.length > 0 && (n = e[0], a += 1)) : (i = Object.keys(e), !r && i.length > 0 && (n = e[i[0]], a += 1));
	for (let r = a; r < i.length; r++) {
		let a = i[r], o = e[a];
		n = t(n, o, a, e);
	}
	return n;
}
// resources/composables/useApiSync.js
var Uc = (e, t) => Hc(e, (e, n, r) => (ze(n, t[r]) || (e[r] = n), e), {}), Wc = (e, t = {}) => {
	let n = t.disableUpdate === !0, r = t.useInertia ?? !1, i = t.router, o = t.reload ?? void 0, s = t.debounce ?? 500, c = t.updateItemRoute, l = t.updateItemMethod, u = t.itemValue, d = ie(!1), f = (e = !0) => d.value = e, p = a(() => Le(e())), m = ie(), h = a(() => Le(m.value)), g = Me(null, 4e3), _ = (e) => n ? Promise.resolve() : r ? new Promise((n, r) => {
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
	}) : Ie({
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
	let v = {}, y = null, b = Re(async () => {
		let e = { ...v };
		v = {};
		try {
			await _(e);
		} catch {
			x(), await S(), m.value = y, await S(), C();
		}
	}, s), { pause: x, resume: C } = Fe(h, (e, t) => {
		if (t !== void 0) {
			let n = Uc(e, t);
			if (Object.keys(n).length === 0) return;
			y = t, v = Be(v, n), v[u] = e[u], b(), d.value && b.flush();
		}
	}, { deep: !0 });
	return {
		data: m,
		error: g,
		update: _,
		setImmediate: f
	};
}, Gc = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Kc = "M9,3H11V5H9V3M13,3H15V5H13V3M9,7H11V9H9V7M13,7H15V9H13V7M9,11H11V13H9V11M13,11H15V13H13V11M9,15H11V17H9V15M13,15H15V17H13V15M9,19H11V21H9V19M13,19H15V21H13V19Z", qc = { class: "evo-sortable-treeview__item" }, Jc = { class: "evo-sortable-treeview__item-content" }, Yc = {
	ref: "item",
	class: "evo-sortable-treeview__actions"
}, Xc = { class: "evo-sortable-treeview__action-drag" }, Zc = { class: "evo-sortable-treeview__action-title" }, Qc = {
	class: "d-flex align-center flex items-center",
	ref: "columns"
}, $c = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeviewItem" }, {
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
		let t = e, n = fe(), r = me("columns"), i = v(Ge), u = a(() => i.config.value.itemTitle), p = a(() => i.config.value.itemValue), m = a(() => i.config.value.itemChildren), h = a(() => i.config.value.itemChildrenCount), { data: g, error: _ } = Wc(() => t.item, {
			...i.config.value,
			onSuccess: (e) => {
				i.emit("updated", e);
			},
			onError: (e) => {
				i.emit("error", e);
			},
			useInertia: i.treeProps.value.useInertia,
			router: i.treeProps.value.router ?? Ue,
			reload: i.treeProps.value.reload ? i.treeProps.value.reload : typeof i.treeProps.value.model == "string" ? [i.treeProps.value.model] : void 0
		}), y = ie([]), { width: b } = Pe(r);
		ge(b, (e) => {
			if (!r.value) return [];
			y.value = Array.from(r.value?.children).map((e) => {
				let { width: t } = e.getBoundingClientRect();
				return t;
			});
		}, { immediate: !0 });
		let { registerItem: x } = v(Ge);
		x(n, y);
		let S = ie([]), w = a(() => !!(t.item[h.value] > 0 || S.value?.length || Array.isArray(t.item[m.value]) && t.item[m.value]?.length > 0)), T = ie(!1);
		Ne(() => t.item[m.value], S, {
			direction: "ltr",
			transform: { ltr: (e) => e },
			immediate: !0
		});
		let E = a(() => w.value && S.value?.length > 0), D = ie(!1), ee = () => {
			if (D.value || E.value) return D.value = !D.value;
			T.value = !0, i.onLoadChildren(t.item).then((e) => {
				S.value = e.data.children ?? [], D.value = !D.value;
			}).finally(() => {
				T.value = !1;
			});
		};
		return (e, n) => (O(), c("li", qc, [l("div", Jc, [l("div", Yc, [
			l("div", { class: C(["evo-sortable-treeview__action-expand", { "is-expanded": D.value }]) }, [w.value ? (O(), o(M(Cs), {
				key: 0,
				icon: "",
				variant: "flat",
				size: "small",
				loading: T.value,
				onClick: ee
			}, {
				default: ve(() => [f(M(Ds), {
					class: "evo-sortable-treeview__expand-icon",
					size: "24",
					path: M(Gc),
					rotate: D.value ? 90 : 0
				}, null, 8, ["path", "rotate"])]),
				_: 1
			}, 8, ["loading"])) : s("", !0)], 2),
			l("div", Xc, [f(M(Cs), {
				variant: "plain",
				size: "small",
				class: "drag-handle cursor-move"
			}, {
				default: ve(() => [f(M(Ds), { path: M(Kc) }, null, 8, ["path"])]),
				_: 1
			})]),
			l("div", Zc, [
				oe(e.$slots, "item.prepend-title", { item: t.item }),
				oe(e.$slots, "item.title", {
					item: t.item,
					title: t.item[u.value]
				}, () => [d(ce(t.item[u.value]), 1)]),
				oe(e.$slots, "item.append-title", { item: t.item })
			])
		], 512), l("div", Qc, [oe(e.$slots, "item.columns", { item: M(g) })], 512)]), f(M(He), { slots: e.$slots }, {
			default: ve(() => [f(el, {
				modelValue: S.value,
				"onUpdate:modelValue": n[0] ||= (e) => S.value = e,
				"is-expanded": D.value,
				"is-empty": !w.value,
				depth: t.depth + 1,
				"parent-id": t.item[p.value]
			}, null, 8, [
				"modelValue",
				"is-expanded",
				"is-empty",
				"depth",
				"parent-id"
			])]),
			_: 1
		}, 8, ["slots"])]));
	}
}), el = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeviewChildren" }, {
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
		let n = pe(t, "modelValue"), r = t, i = v(Ge), l = a(() => i.config.value.itemValue), d = a(() => ({
			class: "evo-sortable-treeview__drag-area",
			style: {
				minHeight: r.isEmpty ? "1px" : "",
				paddingLeft: r.parentId ? "1rem" : "0px"
			},
			tag: "ul",
			group: i.group,
			draggable: "li",
			handle: ".drag-handle",
			"onUpdate:modelValue": (e) => i.onSorted(e, r.parentId)
		}));
		return (t, i) => (O(), o(M(La), null, {
			default: ve(() => [r.isExpanded || r.isEmpty ? (O(), o(M(Mr), x({
				key: 0,
				modelValue: n.value,
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e
			}, d.value), {
				default: ve(() => [(O(!0), c(e, null, ae(n.value, (e) => (O(), o($c, {
					key: `${e[l.value]}_item`,
					item: e,
					depth: r.depth
				}, u({ _: 2 }, [ae(t.$slots, (e, n) => ({
					name: n,
					fn: ve((e) => [oe(t.$slots, n, x({ ref_for: !0 }, e))])
				}))]), 1032, ["item", "depth"]))), 128))]),
				_: 3
			}, 16, ["modelValue"])) : s("", !0)]),
			_: 3
		}));
	}
}), tl = {
	ref: "treeview",
	class: "evo-sortable-treeview"
}, nl = {
	key: 0,
	class: "evo-sortable-treeview__header"
}, rl = {
	key: 1,
	class: "evo-sortable-treeview__header--empty"
}, il = /*@__PURE__*/ Object.assign({ name: "EvoSortableTreeview" }, {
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
		let r = fe(), i = n, o = t, s = a(() => typeof o.model == "string" ? We().props[o.model] : o.model), l = a(() => s.value?.config ?? {}), u = a(() => s.value?.headers ?? []), d = a(() => s.value?.data ?? s.value), p = ie(d.value);
		ge(d, (e) => {
			p.value = e;
		});
		let m = ie(/* @__PURE__ */ new Map()), h = a(() => Array.from(m.value.values()).reduce((e, t) => {
			for (let n in t.value) {
				let r = t.value[n] ?? 0;
				(!e[n] || r > e[n]) && (e[n] = r);
			}
			return e;
		}, []));
		return ne(Ge, {
			group: r,
			config: l,
			treeProps: a(() => Ve(o, [
				"itemChildren",
				"itemChildrenCount",
				"itemTitle",
				"itemValue",
				"useInertia",
				"router",
				"reload",
				"model"
			])),
			registerItem: (e, t) => {
				m.value.set(e, t);
			},
			emit(e, t) {
				i(e, t);
			},
			onSorted: (e, t) => {
				let n = e.map((e) => e[l.value.itemValue]) ?? [];
				return i("sorted", {
					parentId: t,
					ids: n,
					$event: e
				}), Ie({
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
			onLoadChildren: (e) => Ie({
				url: l.value.loadChildrenRoute,
				method: l.value.loadChildrenMethod,
				params: {
					model: s.value.modelClass,
					model_id: e[l.value.itemValue]
				},
				withCredentials: !0
			})
		}), (t, n) => (O(), c("div", tl, [p.value?.length > 0 ? (O(), c("header", nl, [oe(t.$slots, "header", {}, () => [(O(!0), c(e, null, ae(u.value, (e, t) => (O(), c("div", {
			key: e.value,
			class: "evo-sortable-treeview__header--text",
			style: w({
				width: `${h.value[t]}px`,
				textAlign: e.align ?? "left"
			})
		}, ce(e.title), 5))), 128))])])) : (O(), c("header", rl, " No items found ")), f(M(He), { slots: t.$slots }, {
			default: ve(() => [f(el, {
				modelValue: p.value,
				"onUpdate:modelValue": n[0] ||= (e) => p.value = e,
				depth: 0,
				"is-expanded": ""
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 8, ["slots"])], 512));
	}
});
export { il as EvoSortableTreeview };
