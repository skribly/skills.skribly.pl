var e = document.querySelector(`[data-copy-status]`), t = 0;
if (navigator.clipboard) for (let n of document.querySelectorAll(`[data-copy]`)) {
	let r = n.parentElement?.querySelector(`code`), i = n.querySelector(`[data-copy-label]`);
	if (!r || !i) continue;
	let a = i.textContent ?? ``;
	n.hidden = !1, n.addEventListener(`click`, async () => {
		try {
			await navigator.clipboard.writeText(r.textContent ?? ``);
		} catch {
			return;
		}
		i.textContent = n.dataset.copied ?? a, window.setTimeout(() => i.textContent = a, 2e3), e && (e.textContent = e.dataset.message ?? ``, window.clearTimeout(t), t = window.setTimeout(() => e.textContent = ``, 3e3));
	});
}
var n = document.querySelector(`[data-filter]`);
if (n) {
	let e = n.querySelector(`input[type="search"]`), t = document.querySelector(`[data-filter-count]`), r = document.querySelector(`[data-filter-none]`), i = [...document.querySelectorAll(`[data-skill][data-words]`)], a = [...document.querySelectorAll(`[data-skill-group]`)], o = () => {
		let o = (e?.value ?? ``).toLowerCase().split(/\s+/).filter(Boolean), s = new FormData(n).get(`group`) ?? `all`, c = 0;
		for (let e of i) {
			let t = (s === `all` || e.dataset.group === s) && o.every((t) => (e.dataset.words ?? ``).includes(t));
			e.hidden = !t, t && c++;
		}
		for (let e of a) e.hidden = !e.querySelector(`[data-skill]:not([hidden])`);
		t && (t.textContent = (t.dataset.template ?? ``).replace(`{shown}`, String(c))), r && (r.hidden = c !== 0);
	}, s = new URLSearchParams(window.location.search).get(`q`);
	e && s && (e.value = s), n.hidden = !1, n.addEventListener(`input`, o), n.addEventListener(`submit`, (e) => e.preventDefault()), o();
}
for (let e of document.querySelectorAll(`[data-tabs]`)) {
	let t = e.querySelector(`[role="tablist"]`), n = [...e.querySelectorAll(`[role="tab"]`)], r = (e, t) => {
		for (let t of n) {
			let n = t === e;
			t.setAttribute(`aria-selected`, String(n)), t.tabIndex = n ? 0 : -1;
			let r = document.getElementById(t.getAttribute(`aria-controls`) ?? ``);
			r && (r.hidden = !n);
		}
		t && e.focus();
	};
	if (t && n.length !== 0) {
		t.hidden = !1, r(n[0], !1);
		for (let e of n) e.addEventListener(`click`, () => r(e, !1)), e.addEventListener(`keydown`, (t) => {
			let i = n.indexOf(e), a = {
				ArrowRight: i + 1,
				ArrowLeft: i - 1,
				Home: 0,
				End: n.length - 1
			}[t.key];
			a !== void 0 && (t.preventDefault(), r(n[(a + n.length) % n.length], !0));
		});
	}
}
var r = document.documentElement, i = [...document.querySelectorAll(`img[data-still]`)], a = [...document.querySelectorAll(`source[data-still]`)], o = () => {
	let e = r.classList.contains(`a11y-reduce-motion`) || r.dataset.skMotion === `paused`;
	for (let t of i) {
		t.dataset.moving ??= t.getAttribute(`src`) ?? ``;
		let n = e ? t.dataset.still : t.dataset.moving;
		n && t.getAttribute(`src`) !== n && t.setAttribute(`src`, n);
	}
	for (let t of a) {
		t.dataset.moving ??= t.srcset;
		let n = e ? t.dataset.still : t.dataset.moving;
		n && t.getAttribute(`srcset`) !== n && t.setAttribute(`srcset`, n);
	}
};
i.length && (o(), new MutationObserver(o).observe(r, {
	attributes: !0,
	attributeFilter: [`class`, `data-sk-motion`]
}));
