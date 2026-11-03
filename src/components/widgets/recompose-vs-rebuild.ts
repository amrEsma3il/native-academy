// Which parts of a small screen run again after one state change, in Flutter
// (setState → build), Compose (recomposition, skipping) and SwiftUI (body).
// The tree: Screen → Header, Counter, List. The counter value lives in Screen.
// Options: Flutter `const` children; where the value is read (parent or child).
import { NaElement, define } from '../../scripts/na-element';

type Framework = 'flutter' | 'compose' | 'swiftui';
type NodeId = 'screen' | 'header' | 'counter' | 'list';

interface State {
	framework: Framework;
	constChildren: boolean;
	readInChild: boolean;
	count: number;
	runs: Record<NodeId, number>;
}


/** Which nodes run again after the counter changes. */
export function rerun(framework: Framework, constChildren: boolean, readInChild: boolean): NodeId[] {
	if (framework === 'flutter') {
		// setState in Screen: Screen.build runs and creates new child widgets,
		// except identical (const) instances, which Flutter does not rebuild.
		return constChildren ? ['screen', 'counter'] : ['screen', 'header', 'counter', 'list'];
	}
	// Compose and SwiftUI: only code that reads the changed value runs again;
	// children whose inputs did not change are skipped.
	return readInChild ? ['counter'] : ['screen', 'counter'];
}

class RecomposeVsRebuild extends NaElement<State> {
	protected readonly widgetName = 'recompose';
	private fwButtons: HTMLButtonElement[] = [];
	private constToggle!: HTMLLabelElement;
	private readToggle!: HTMLLabelElement;
	private tree!: HTMLDivElement;
	private explain!: HTMLParagraphElement;

	protected initialState(): State {
		return { framework: 'flutter', constChildren: false, readInChild: false, count: 0, runs: { screen: 0, header: 0, counter: 0, list: 0 } };
	}

	protected setup(): void {
		const picker = this.el('div', { class: 'picker', role: 'group' });
		for (const fw of ['flutter', 'compose', 'swiftui'] as const) {
			const b = this.el('button', { type: 'button', class: 'na-button' }, this.t(fw));
			b.dataset.fw = fw;
			this.listen(b, 'click', () => this.setState({ framework: fw, runs: { screen: 0, header: 0, counter: 0, list: 0 } }));
			this.fwButtons.push(b);
			picker.append(b);
		}
		const constBox = this.el('input', { type: 'checkbox' });
		this.listen(constBox, 'change', () => this.setState({ constChildren: constBox.checked }));
		this.constToggle = this.el('label', { class: 'na-chip toggle' }, constBox, ' ', this.t('const'));
		const readBox = this.el('input', { type: 'checkbox' });
		this.listen(readBox, 'change', () => this.setState({ readInChild: readBox.checked }));
		this.readToggle = this.el('label', { class: 'na-chip toggle' }, readBox, ' ', this.t('readInChild'));
		const tap = this.el('button', { type: 'button', class: 'na-button', 'data-variant': 'solid' }, this.t('tap'));
		this.listen(tap, 'click', () => this.bump());
		const reset = this.el('button', { type: 'button', class: 'na-button' }, this.t('reset'));
		this.listen(reset, 'click', () => this.setState({ count: 0, runs: { screen: 0, header: 0, counter: 0, list: 0 } }));
		this.tree = this.el('div', { class: 'tree' });
		this.explain = this.el('p', { class: 'note', 'aria-live': 'polite' });
		this.querySelector('[data-stage]')!.replaceChildren(
			picker,
			this.el('div', { class: 'controls' }, this.constToggle, this.readToggle),
			this.tree,
			this.el('div', { class: 'controls' }, tap, reset),
			this.explain,
		);
	}

	private bump(): void {
		const { framework, constChildren, readInChild } = this.state;
		const runs = { ...this.state.runs };
		const ran = rerun(framework, constChildren, readInChild);
		for (const id of ran) runs[id]++;
		this.setState({ count: this.state.count + 1, runs });
		if (!this.reducedMotion) {
			for (const id of ran) {
				const node = this.tree.querySelector<HTMLElement>(`[data-node="${id}"]`);
				node?.animate([{ outlineColor: 'var(--sl-color-accent)', outlineWidth: '3px' }, { outlineColor: 'transparent', outlineWidth: '3px' }], { duration: 600 });
			}
		}
	}

	protected render(): void {
		const { framework, constChildren, readInChild, count, runs } = this.state;
		this.fwButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fw === framework)));
		this.constToggle.hidden = framework !== 'flutter';
		this.readToggle.hidden = framework === 'flutter';
		(this.constToggle.querySelector('input') as HTMLInputElement).checked = constChildren;
		(this.readToggle.querySelector('input') as HTMLInputElement).checked = readInChild;
		const ran = new Set(rerun(framework, constChildren, readInChild));
		const box = (id: NodeId, extra = '') =>
			this.el(
				'div',
				{ class: `node${ran.has(id) && count > 0 ? ' hot' : ''}`, 'data-node': id },
				this.el('code', { dir: 'ltr' }, this.t(`${framework}.${id}`) + extra),
				this.el('span', { class: 'runs' }, this.t('runs', { n: runs[id] })),
			);
		this.tree.replaceChildren(
			box('screen'),
			this.el('div', { class: 'children' }, box('header'), box('counter', ` = ${count}`), box('list')),
		);
		const key = framework === 'flutter' ? (constChildren ? 'explain.flutterConst' : 'explain.flutter') : readInChild ? `explain.${framework}Child` : `explain.${framework}Parent`;
		this.explain.replaceChildren(...this.bidi(this.t(key)));
	}
}

define('na-recompose-vs-rebuild', RecomposeVsRebuild);
