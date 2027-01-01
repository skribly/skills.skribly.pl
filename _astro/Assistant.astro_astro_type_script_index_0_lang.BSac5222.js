import { n as e } from "./strings.Cra35IUE.js";
var t = class extends Error {
	name = `AskSkriblyError`;
	status;
	problem;
	constructor(e, t) {
		super(`Ask Skribly answered ${e}`), this.status = e, this.problem = t;
	}
};
function n(e, t) {
	if (!e || !t) return !1;
	try {
		let t = new URL(e);
		return t.protocol === `https:` || [`localhost`, `127.0.0.1`].includes(t.hostname);
	} catch {
		return !1;
	}
}
function r({ endpoint: e, locale: n, sentText: r, sentHref: i, token: a, fetcher: o = (e, t) => globalThis.fetch(e, t) }) {
	return {
		kind: `team`,
		model: ``,
		provider: ``,
		sentHref: i,
		async ask(i, { signal: s, email: c }) {
			let l = await a(s), u = await o(e, {
				method: `POST`,
				headers: { "Content-Type": `application/json` },
				body: JSON.stringify({
					question: i,
					...c === void 0 ? {} : { email: c },
					locale: n,
					turnstileToken: l
				}),
				credentials: `omit`,
				signal: s
			});
			if (u.status !== 202) throw new t(u.status, await u.json().catch(() => null));
			return { text: r };
		}
	};
}
var i = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`;
function a(e) {
	let t = e.defaultView;
	return t?.turnstile ? Promise.resolve(t.turnstile) : new Promise((n, r) => {
		let a = e.querySelector(`script[src="${i}"]`);
		a || (a = e.createElement(`script`), a.src = i, a.async = !0, e.head.append(a)), a.addEventListener(`load`, () => t?.turnstile ? n(t.turnstile) : r(Error(`turnstile`))), a.addEventListener(`error`, () => r(Error(`turnstile`)));
	});
}
function o({ siteKey: e, container: t, action: n = `ask`, doc: r = t.ownerDocument }) {
	let i = null, o = null, s = (e) => {
		let t = o;
		o = null, t && (typeof e == `string` ? t.resolve(e) : t.reject(e));
	}, c = () => (i ??= a(r).then((r) => ({
		api: r,
		id: r.render(t, {
			sitekey: e,
			action: n,
			execution: `execute`,
			appearance: `interaction-only`,
			callback: (e) => s(e),
			"error-callback": () => s(Error(`turnstile`)),
			"expired-callback": () => s(Error(`turnstile`))
		})
	})), i.catch(() => {
		i = null;
	}), i), l = () => s(Error(`aborted`));
	return async (e) => {
		let { api: t, id: n } = await c();
		return new Promise((r, i) => {
			e.addEventListener(`abort`, l, { once: !0 }), o = {
				resolve: (i) => {
					e.removeEventListener(`abort`, l), t.reset(n), r(i);
				},
				reject: (r) => {
					e.removeEventListener(`abort`, l), t.reset(n), i(r);
				}
			}, t.execute(n);
		});
	};
}
var s = /^([a-z][a-z0-9+.-]*):/i, c = /^[\\/]{2}/, l = [
	`http`,
	`https`,
	`mailto`,
	`tel`
];
function u(e, t = l) {
	let n = e.trim(), r = [...n].filter((e) => {
		let t = e.codePointAt(0) ?? 0;
		return t > 32 && t !== 127;
	}).join(``), i = s.exec(r);
	return i && !t.includes((i[1] ?? ``).toLowerCase()) || c.test(r) && !t.includes(`http`) && !t.includes(`https`) ? null : n;
}
var d = `<svg class="sk-icon" data-icon="ai.sparkles" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>`, f = `<svg class="sk-icon" data-icon="action.close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
function p(e, t, n, r) {
	let i = e.createElement(t);
	return n && (i.className = n), r !== void 0 && (i.textContent = r), i;
}
function m(e, t, n) {
	let r = p(e, `p`, `sk-ai-note`), i = p(e, `a`, `sk-ai-note__link`, n.whatIsSent);
	return i.href = t.sentHref, r.append(p(e, `span`, `sk-ai-note__badge`, n.aiGenerated), p(e, `span`, `sk-ai-note__model`, `${n.model}: ${t.model}`), p(e, `span`, `sk-ai-note__provider`, `${n.provider}: ${t.provider}`), i), r;
}
function h(e, t, n) {
	if (!n.emailLabel) return {
		nodes: [],
		input: null
	};
	let r = p(e, `label`, `sk-assistant__label`, n.emailLabel);
	r.htmlFor = t;
	let i = p(e, `input`, `sk-assistant__input`);
	if (i.id = t, i.type = `email`, i.autocomplete = `email`, i.maxLength = 254, !n.emailHint) return {
		nodes: [r, i],
		input: i
	};
	let a = p(e, `span`, `sk-assistant__hint`, n.emailHint);
	return a.id = `${t}-hint`, i.setAttribute(`aria-describedby`, a.id), {
		nodes: [
			r,
			a,
			i
		],
		input: i
	};
}
function g(e, t) {
	let n = t?.value.trim() ?? ``;
	return n === `` ? { signal: e } : {
		signal: e,
		email: n
	};
}
var _ = 0;
function v(e, t, n, { doc: r = e.ownerDocument } = {}) {
	let i = `sk-assistant-${++_}`, a = p(r, `button`, `sk-icon-button sk-assistant-button`);
	a.type = `button`, a.setAttribute(`aria-haspopup`, `dialog`), a.setAttribute(`aria-label`, n.open), a.title = n.open, a.innerHTML = d;
	let o = p(r, `dialog`, `sk-assistant`);
	o.setAttribute(`aria-labelledby`, `${i}-title`);
	let s = p(r, `div`, `sk-assistant__head`), c = p(r, `h2`, `sk-assistant__title`, n.title);
	c.id = `${i}-title`;
	let l = p(r, `button`, `sk-icon-button`);
	l.type = `button`, l.setAttribute(`aria-label`, n.close), l.innerHTML = f, s.append(c, l);
	let v = p(r, `div`, `sk-assistant__log`);
	v.setAttribute(`role`, `log`), v.setAttribute(`aria-live`, `polite`), v.setAttribute(`aria-label`, n.log), v.tabIndex = 0;
	let y = p(r, `p`, `sk-assistant__status`);
	y.setAttribute(`role`, `status`);
	let b = p(r, `form`, `sk-assistant__form`);
	b.noValidate = !0;
	let x = p(r, `label`, `sk-assistant__label`, n.questionLabel);
	x.htmlFor = `${i}-question`;
	let S = p(r, `span`, `sk-assistant__hint`, n.questionHint);
	S.id = `${i}-hint`;
	let C = p(r, `textarea`, `sk-assistant__input`);
	C.id = `${i}-question`, C.rows = 3, C.setAttribute(`aria-describedby`, `${S.id} ${i}-status`), y.id = `${i}-status`;
	let w = p(r, `button`, `sk-assistant__send`, n.send);
	w.type = `submit`, b.append(x, S, C);
	let T = t.kind === `team`, E = T ? h(r, `${i}-email`, n) : {
		nodes: [],
		input: null
	};
	b.append(...E.nodes, w);
	let D = p(r, `p`, `sk-assistant__privacy`, n.privacyNote);
	if (T && t.sentHref) {
		let e = p(r, `a`, `sk-assistant__privacy-link`, n.whatIsSent);
		e.href = t.sentHref, D.append(` `, e);
	}
	o.append(s, v, ...T ? [] : [m(r, t, n)], D, y, b), e.append(a, o);
	let O = null, k = null, A = t.sendToTeam?.bind(t), j = 0, M = (e, t, a) => {
		let o = p(r, `form`, `sk-assistant__team`);
		o.noValidate = !0;
		let s = h(r, `${i}-team-${++j}`, n), c = p(r, `button`, `sk-assistant__escalate`, a);
		c.type = `submit`, n.teamNote && o.append(p(r, `p`, `sk-assistant__hint`, n.teamNote)), o.append(...s.nodes, c);
		let l = !1;
		return o.addEventListener(`submit`, (i) => {
			i.preventDefault(), l || (l = !0, c.setAttribute(`aria-disabled`, `true`), y.textContent = n.sending, (async () => {
				try {
					let i = await t(e, g(new AbortController().signal, s.input)), a = o.contains(r.activeElement);
					o.remove(), y.textContent = n.sentToTeam ?? ``, N(n.assistant, i), a && C.focus();
				} catch {
					l = !1, c.removeAttribute(`aria-disabled`), y.textContent = n.teamError ?? n.error;
				}
			})());
		}), o;
	}, N = (e, t, i) => {
		let a = p(r, `div`, `sk-assistant__message`);
		if (a.append(p(r, `strong`, `sk-assistant__who`, e), p(r, `p`, `sk-assistant__text`, t.text)), t.sources?.length) {
			let e = p(r, `ul`, `sk-assistant__sources`);
			e.setAttribute(`aria-label`, n.sources);
			for (let n of t.sources) {
				let t = p(r, `li`), i = u(n.href, [`http`, `https`]);
				if (i === null) t.textContent = n.title;
				else {
					let e = p(r, `a`, void 0, n.title);
					e.href = i, t.append(e);
				}
				e.append(t);
			}
			a.append(e);
		}
		t.disclosure && a.append(p(r, `p`, `sk-assistant__disclosure`, t.disclosure)), i !== void 0 && t.fallbackToTeam && A && n.sendToTeam && a.append(M(i, A, n.sendToTeam)), v.append(a), v.scrollTop = v.scrollHeight;
	}, P = () => {
		o.open || (O = r.activeElement, o.showModal(), C.focus());
	}, F = () => {
		k?.abort(), k = null, o.close();
	};
	return a.addEventListener(`click`, P), l.addEventListener(`click`, F), o.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			e.preventDefault(), F();
			return;
		}
		if (e.key !== `Tab`) return;
		let t = [...o.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`)];
		if (t.length === 0) return;
		let n = t[0], i = t[t.length - 1];
		e.shiftKey && r.activeElement === n ? (e.preventDefault(), i?.focus()) : !e.shiftKey && r.activeElement === i && (e.preventDefault(), n?.focus());
	}), o.addEventListener(`click`, (e) => {
		e.target === o && F();
	}), o.addEventListener(`close`, () => {
		k?.abort(), k = null, w.removeAttribute(`aria-disabled`), y.textContent = ``, O instanceof HTMLElement && O !== r.body ? O.focus() : a.focus();
	}), b.addEventListener(`submit`, (e) => {
		if (e.preventDefault(), k) return;
		let r = C.value.trim();
		if (!r) {
			y.textContent = n.emptyQuestion, C.setAttribute(`aria-invalid`, `true`), C.focus();
			return;
		}
		C.removeAttribute(`aria-invalid`), N(n.you, { text: r }), C.value = ``, y.textContent = n.sending, w.setAttribute(`aria-disabled`, `true`);
		let i = new AbortController();
		k = i, (async () => {
			try {
				let e = await t.ask(r, g(i.signal, E.input));
				if (k !== i) return;
				k = null, w.removeAttribute(`aria-disabled`), y.textContent = ``, N(n.assistant, e, r);
			} catch {
				if (k !== i) return;
				k = null, w.removeAttribute(`aria-disabled`), y.textContent = n.error, C.value = r, C.focus();
			}
		})();
	}), {
		button: a,
		dialog: o,
		destroy() {
			k?.abort(), a.remove(), o.remove();
		}
	};
}
function y(t, n = {}) {
	let r = e(t, n);
	return {
		open: r.assistantOpen,
		title: r.assistantTitle,
		close: r.assistantClose,
		log: r.assistantLog,
		questionLabel: r.assistantQuestion,
		questionHint: r.assistantHint,
		send: r.assistantSend,
		sending: r.assistantSending,
		emptyQuestion: r.assistantEmpty,
		error: r.assistantError,
		you: r.assistantYou,
		assistant: r.assistantName,
		sources: r.assistantSources,
		aiGenerated: r.aiGenerated,
		model: r.aiModel,
		provider: r.aiProvider,
		whatIsSent: r.aiSent,
		privacyNote: r.assistantPrivacy,
		emailLabel: r.askEmail,
		emailHint: r.askEmailHint,
		sendToTeam: r.assistantToTeam,
		sentToTeam: r.assistantToTeamSent,
		teamNote: r.askPrivacy,
		teamError: r.assistantToTeamError
	};
}
function b(e, t = window) {
	if (`skReady` in e.dataset) return null;
	let n = t.skriblyAssistantAdapter;
	if (!n) return null;
	e.dataset.skReady = ``;
	let r = v(e, n, JSON.parse(e.dataset.labels ?? `{}`));
	return e.hidden = !1, r;
}
function x(t, n = {}) {
	return {
		...y(t, n),
		privacyNote: e(t, n).askPrivacy
	};
}
function S(t) {
	if (`skReady` in t.dataset) return null;
	let { endpoint: i, siteKey: a, lang: s, sentHref: c = `` } = t.dataset;
	if (!n(i, a) || i === void 0 || a === void 0) return null;
	let l = s === `pl` ? `pl` : `en`;
	t.dataset.skReady = ``;
	let u = x(l), d = t.ownerDocument.createElement(`div`);
	d.className = `sk-assistant__challenge`;
	let f = v(t, r({
		endpoint: i,
		locale: l,
		sentText: e(l).askSent,
		sentHref: c,
		token: o({
			siteKey: a,
			container: d
		})
	}), u);
	return f.dialog.querySelector(`form`)?.before(d), t.hidden = !1, f;
}
for (let e of document.querySelectorAll(`[data-sk-assistant]`)) e.dataset.endpoint ? S(e) : b(e);
