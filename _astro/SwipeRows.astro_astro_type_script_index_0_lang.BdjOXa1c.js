import { n as e } from "./motion.DMAhcwwu.js";
import { n as t } from "./strings.Cra35IUE.js";
var n = `.sk-grid, .sk-features, .card-grid, [data-sk-swipe]`, r = `(max-width: 47.99rem)`, i = `script, style, template, link, [hidden]`, a = `http://www.w3.org/2000/svg`;
function o(e) {
	let t = e.createElementNS(a, `svg`);
	for (let [e, n] of Object.entries({
		"aria-hidden": `true`,
		class: `sk-icon`,
		"data-icon": `chevron.right`,
		focusable: `false`,
		viewBox: `0 0 24 24`,
		width: `20`,
		height: `20`,
		fill: `none`,
		stroke: `currentColor`,
		"stroke-width": `1.75`,
		"stroke-linecap": `round`,
		"stroke-linejoin": `round`
	})) t.setAttribute(e, n);
	let n = e.createElementNS(a, `path`);
	return n.setAttribute(`d`, `m9 18 6-6-6-6`), t.append(n), t;
}
var s = 0;
function c(e) {
	return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
}
function l(e) {
	return [...e.children].filter((e) => e instanceof HTMLElement && !e.matches(i));
}
function u(e) {
	return !(e instanceof HTMLElement) || e.closest(`[data-sk-swipe="off"]`) || e.closest(`astro-island`) || `skSwipeReady` in e.dataset || l(e).length < 2 ? !1 : e.matches(`.sk-features, .card-grid, [data-sk-swipe]`) ? !0 : e.querySelector(`:scope > .sk-card, :scope > .sk-feature, :scope > * > .sk-card, :scope > * > .sk-feature`) !== null;
}
function d(e) {
	let t = e;
	for (let e = 0; t && e < 4; e += 1) {
		let e = t.previousElementSibling;
		for (; e;) {
			if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
			let t = e.querySelector(`h1, h2, h3, h4, h5, h6`);
			if (t) return t.textContent?.trim() || null;
			e = e.previousElementSibling;
		}
		t = t.parentElement;
	}
	return null;
}
function f(e, t, n, r) {
	let i = e.createElement(`button`);
	return i.type = `button`, i.className = `sk-icon-button sk-swipe-bar__${n}`, i.setAttribute(`aria-label`, t), i.setAttribute(`aria-controls`, r), i.append(o(e)), i;
}
function p(e, t) {
	if (t.length === 0) return 0;
	let n = getComputedStyle(e).direction === `rtl`, r = e.getBoundingClientRect(), i = e.scrollWidth - e.clientWidth;
	if (i > 0 && Math.abs(e.scrollLeft) >= i - 4) return t.length - 1;
	let a = 0, o = 1 / 0;
	return t.forEach((e, t) => {
		let i = e.getBoundingClientRect(), s = Math.abs(n ? r.right - i.right : i.left - r.left);
		s < o && (o = s, a = t);
	}), a;
}
function m(n, i = window, a = {}) {
	let o = i.document, u = t(c(o), a), m = l(n);
	n.dataset.skSwipeReady = ``, s += 1, n.id ||= `sk-swipe-${s}`, !n.hasAttribute(`aria-label`) && !n.hasAttribute(`aria-labelledby`) && n.setAttribute(`aria-label`, d(n) ?? u.swipeRow);
	let h = o.createElement(`div`);
	h.className = `sk-swipe-bar`, h.dataset.skSwipeBar = ``;
	let g = f(o, u.swipePrevious, `previous`, n.id), _ = f(o, u.swipeNext, `next`, n.id), v = o.createElement(`span`);
	v.className = `sk-swipe-bar__position`, v.setAttribute(`aria-hidden`, `true`);
	let y = o.createElement(`p`);
	y.className = `sk-swipe-bar__hint`, y.textContent = u.swipeHint, h.append(g, v, _, y), n.after(h);
	let b = i.matchMedia?.(r), x = 0, S = () => {
		x = 0;
		let e = p(n, m), t = n.scrollWidth - n.clientWidth, r = Math.abs(n.scrollLeft);
		g.disabled = r <= 4, _.disabled = t <= 4 || r >= t - 4, v.textContent = `${e + 1} / ${m.length}`;
	}, C = (t) => {
		m[Math.max(0, Math.min(m.length - 1, t))]?.scrollIntoView({
			behavior: e(i) ? `smooth` : `instant`,
			block: `nearest`,
			inline: `start`
		});
	}, w = () => {
		b?.matches ?? !1 ? (n.tabIndex = 0, /^(UL|OL)$/.test(n.tagName) || n.setAttribute(`role`, `region`)) : (n.removeAttribute(`tabindex`), n.getAttribute(`role`) === `region` && n.removeAttribute(`role`)), S();
	};
	n.addEventListener(`scroll`, () => {
		h.dataset.skSwipeMoved = ``, x === 0 && (x = i.requestAnimationFrame(S));
	}, { passive: !0 }), g.addEventListener(`click`, () => C(p(n, m) - 1)), _.addEventListener(`click`, () => C(p(n, m) + 1)), n.addEventListener(`keydown`, (e) => {
		if (!(b?.matches ?? !1) || e.target !== n) return;
		let t = getComputedStyle(n).direction === `rtl`, r = e.key === `ArrowRight` ? 1 : e.key === `ArrowLeft` ? -1 : 0;
		if (r !== 0) C(p(n, m) + (t ? -r : r));
		else if (e.key === `Home`) C(0);
		else if (e.key === `End`) C(m.length - 1);
		else return;
		e.preventDefault();
	}), b?.addEventListener?.(`change`, w), typeof ResizeObserver == `function` && new ResizeObserver(S).observe(n), w();
}
function h(e = window, t = {}) {
	for (let r of e.document.querySelectorAll(n)) u(r) && m(r, e, t);
}
h(window);
