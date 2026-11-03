// Constraints playground: one parent, one child, three layout systems.
// Flutter: constraints go down, sizes go up; a child cannot leave its constraints.
// Compose: size modifiers respect incoming constraints (requiredSize would not).
// SwiftUI: the parent proposes, the child chooses; a fixed frame keeps its size.
import { NaElement, define } from '../../scripts/na-element';

type Child = 'fixed' | 'fill' | 'content';

interface State {
	parent: number;
	tight: boolean;
	child: Child;
}

const FIXED = 200;
const CONTENT = 120;
const MIN_LOOSE = 0;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Resulting child width per framework. */
export function solve(parent: number, tight: boolean, child: Child) {
	const min = tight ? parent : MIN_LOOSE;
	const want = child === 'fixed' ? FIXED : child === 'fill' ? parent : CONTENT;
	const flutter = clamp(want, min, parent);
	const compose = clamp(want, min, parent);
	const swiftui = child === 'fixed' ? FIXED : child === 'fill' ? parent : Math.min(CONTENT, parent);
	return { flutter, compose, swiftui };
}

class ConstraintsPlayground extends NaElement<State> {
	protected readonly widgetName = 'constraints';
	private slider!: HTMLInputElement;
	private value!: HTMLSpanElement;
	private tightBox!: HTMLInputElement;
	private childButtons: HTMLButtonElement[] = [];
	private grid!: HTMLDivElement;

	protected initialState(): State {
		return { parent: 160, tight: false, child: 'fixed' };
	}

	protected setup(): void {
		this.slider = this.el('input', { type: 'range', min: '80', max: '320', step: '10', 'aria-label': this.t('parent') });
		this.value = this.el('span', { class: 'readout', dir: 'ltr' });
		this.listen(this.slider, 'input', () => this.setState({ parent: Number(this.slider.value) }));
		this.tightBox = this.el('input', { type: 'checkbox' });
		this.listen(this.tightBox, 'change', () => this.setState({ tight: this.tightBox.checked }));
		const picker = this.el('div', { class: 'picker', role: 'group', 'aria-label': this.t('child') });
		for (const c of ['fixed', 'fill', 'content'] as const) {
			const b = this.el('button', { type: 'button', class: 'na-button' }, this.t(`child.${c}`));
			b.dataset.child = c;
			this.listen(b, 'click', () => this.setState({ child: c }));
			this.childButtons.push(b);
			picker.append(b);
		}
		this.grid = this.el('div', { class: 'grid' });
		this.querySelector('[data-stage]')!.replaceChildren(
			this.el('label', { class: 'field' }, this.el('span', {}, this.t('parent'), ' ', this.value), this.slider),
			this.el('div', { class: 'controls' }, this.el('label', { class: 'na-chip toggle' }, this.tightBox, ' ', this.t('tight')), picker),
			this.grid,
		);
	}

	protected render(): void {
		const { parent, tight, child } = this.state;
		this.slider.value = String(parent);
		this.value.textContent = tight ? `width = ${parent}` : `0 ≤ width ≤ ${parent}`;
		this.tightBox.checked = tight;
		this.childButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.child === child)));
		const result = solve(parent, tight, child);
		const code: Record<string, string> = {
			flutter: child === 'fixed' ? 'SizedBox(width: 200)' : child === 'fill' ? 'SizedBox(width: double.infinity)' : 'Text("…")',
			compose: child === 'fixed' ? 'Modifier.width(200.dp)' : child === 'fill' ? 'Modifier.fillMaxWidth()' : 'Text("…")',
			swiftui: child === 'fixed' ? '.frame(width: 200)' : child === 'fill' ? '.frame(maxWidth: .infinity)' : 'Text("…")',
		};
		const scale = 0.8;
		this.grid.replaceChildren(
			...(['flutter', 'compose', 'swiftui'] as const).map((fw) => {
				const w = result[fw];
				const overflow = w > parent;
				const stage = this.el('div', { class: 'box-stage', dir: 'ltr' });
				const parentBox = this.el('div', { class: 'parent-box' });
				parentBox.style.inlineSize = `${parent * scale}px`;
				const childBox = this.el('div', { class: `child-box${overflow ? ' overflow' : ''}` });
				childBox.style.inlineSize = `${w * scale}px`;
				parentBox.append(childBox);
				stage.append(parentBox);
				return this.el(
					'section',
					{ class: 'col', 'data-col': fw === 'compose' ? 'android' : fw === 'swiftui' ? 'ios' : 'flutter' },
					this.el('h5', {}, this.t(fw)),
					this.el('code', { dir: 'ltr' }, code[fw]),
					stage,
					this.el('p', { class: `result ${overflow ? 'warn' : ''}` }, this.t(overflow ? 'overflow' : 'width', { w })),
				);
			}),
		);
	}
}

define('na-constraints-playground', ConstraintsPlayground);
