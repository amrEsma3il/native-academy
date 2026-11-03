// Shared base for every interactive widget. It gives each widget the same:
// - locale and direction (from the page, so RTL works without per-widget code),
// - strings (a JSON <script data-na-strings> child rendered by the Astro wrapper),
// - saved state (guarded localStorage, one key per widget instance),
// - theme changes (Starlight sets html[data-theme]),
// - reduced-motion preference,
// - cleanup of listeners and timers when the element leaves the page.
import { keys, readJson, writeJson } from './storage';
import { splitLtr } from '../plugins/ltr-tokens.mjs';

export type Strings = Record<string, string>;

export abstract class NaElement<State extends object = Record<string, never>> extends HTMLElement {
	/** Unique widget name, used in storage keys. */
	protected abstract readonly widgetName: string;
	/** State used when nothing is saved yet. */
	protected abstract initialState(): State;
	/** Build the DOM once. Called after strings and state are ready. */
	protected abstract setup(): void;
	/** Draw the current state. Called after setup and after every setState. */
	protected abstract render(): void;
	/** Optional: react to light/dark switches. */
	protected onThemeChange(): void {}

	protected strings: Strings = {};
	protected state!: State;
	private cleanups: Array<() => void> = [];
	private started = false;

	get locale(): 'ar' | 'en' {
		return (this.closest('[lang]')?.getAttribute('lang') ?? document.documentElement.lang).startsWith('en') ? 'en' : 'ar';
	}

	get isRtl(): boolean {
		return getComputedStyle(this).direction === 'rtl';
	}

	get theme(): 'light' | 'dark' {
		return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
	}

	get reducedMotion(): boolean {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	private get storageKey(): string {
		return keys.widget(this.widgetName, this.id || 'default');
	}

	connectedCallback(): void {
		if (this.started) return;
		this.started = true;
		const json = this.querySelector<HTMLScriptElement>('script[data-na-strings]');
		this.strings = json ? (JSON.parse(json.textContent || '{}') as Strings) : {};
		this.state = { ...this.initialState(), ...readJson<Partial<State>>(this.storageKey, {}) };
		this.setup();
		this.render();
		const observer = new MutationObserver(() => this.onThemeChange());
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
		this.cleanups.push(() => observer.disconnect());
	}

	disconnectedCallback(): void {
		this.cleanups.forEach((fn) => fn());
		this.cleanups = [];
		this.started = false;
	}

	/** Translate a string and fill `{name}` placeholders. */
	protected t(key: string, vars: Record<string, string | number> = {}): string {
		const text = this.strings[key] ?? key;
		return text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
	}

	protected setState(patch: Partial<State>, persist = true): void {
		this.state = { ...this.state, ...patch };
		if (persist) writeJson(this.storageKey, this.state);
		this.render();
	}

	/** Add a listener that is removed automatically. */
	protected listen<K extends keyof HTMLElementEventMap>(
		target: EventTarget,
		type: K | string,
		handler: (event: Event) => void,
	): void {
		target.addEventListener(type, handler);
		this.cleanups.push(() => target.removeEventListener(type, handler));
	}

	protected interval(fn: () => void, ms: number): () => void {
		const id = window.setInterval(fn, ms);
		const stop = () => window.clearInterval(id);
		this.cleanups.push(stop);
		return stop;
	}

	/** Small DOM helper: el('button', { class: 'na-button' }, 'Next'). */
	protected el<K extends keyof HTMLElementTagNameMap>(
		tag: K,
		attrs: Record<string, string> = {},
		...children: Array<Node | string>
	): HTMLElementTagNameMap[K] {
		const node = document.createElement(tag);
		for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
		node.append(...children.flatMap((c) => (typeof c === 'string' ? this.bidi(c) : [c])));
		return node;
	}

	/** Text as nodes, with numbers+units and platform versions isolated as LTR (see ltr-tokens.mjs). */
	protected bidi(text: string): Array<Node | string> {
		return splitLtr(text).map((p) => {
			if (!p.ltr) return p.text;
			const b = document.createElement('bdi');
			b.dir = 'ltr';
			b.textContent = p.text;
			return b;
		});
	}

	/** Same as el() for SVG elements. */
	protected svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}): SVGElementTagNameMap[K] {
		const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
		for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
		return node;
	}
}

/** Register once, even if the module is evaluated twice. */
export function define(name: string, ctor: CustomElementConstructor): void {
	if (!customElements.get(name)) customElements.define(name, ctor);
}
