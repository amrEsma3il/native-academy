import { NaElement, define } from '../../scripts/na-element';
import { scenarios, columns, type Column, type Scenario } from './lifecycle.data';

interface State {
	scenario: string;
	step: number;
}

const order: Column[] = ['android', 'uikit', 'swiftui', 'flutter'];

class LifecycleStepper extends NaElement<State> {
	protected readonly widgetName = 'lifecycle';
	private picker!: HTMLDivElement;
	private grid!: HTMLDivElement;
	private heading!: HTMLHeadingElement;
	private note!: HTMLParagraphElement;
	private counter!: HTMLSpanElement;
	private prev!: HTMLButtonElement;
	private next!: HTMLButtonElement;

	protected initialState(): State {
		return { scenario: this.dataset.scenario ?? 'cold-start', step: 0 };
	}

	private get current(): Scenario {
		return scenarios.find((s) => s.id === this.state.scenario) ?? scenarios[0];
	}

	protected setup(): void {
		const lang = this.locale;
		this.picker = this.el('div', { class: 'picker', role: 'group', 'aria-label': this.t('scenarios') });
		for (const s of scenarios) {
			const button = this.el('button', { type: 'button', class: 'na-button', 'data-id': s.id }, lang === 'ar' ? s.label_ar : s.label_en);
			this.listen(button, 'click', () => this.setState({ scenario: s.id, step: 0 }));
			this.picker.append(button);
		}
		this.heading = this.el('h4', { class: 'step-title' });
		this.counter = this.el('span', { class: 'counter', 'aria-live': 'polite' });
		this.grid = this.el('div', { class: 'grid' });
		this.note = this.el('p', { class: 'note' });
		this.prev = this.el('button', { type: 'button', class: 'na-button' }, this.t('prev'));
		this.next = this.el('button', { type: 'button', class: 'na-button', 'data-variant': 'solid' }, this.t('next'));
		this.listen(this.prev, 'click', () => this.setState({ step: Math.max(0, this.state.step - 1) }));
		this.listen(this.next, 'click', () => this.setState({ step: Math.min(this.current.steps.length - 1, this.state.step + 1) }));
		const nav = this.el('div', { class: 'nav' }, this.prev, this.counter, this.next);
		const stage = this.querySelector('[data-stage]')!;
		stage.replaceChildren(this.picker, this.heading, this.grid, this.note, nav);
	}

	protected render(): void {
		const lang = this.locale;
		const scenario = this.current;
		const index = Math.min(this.state.step, scenario.steps.length - 1);
		const step = scenario.steps[index];
		this.picker.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === scenario.id)));
		this.heading.replaceChildren(...this.bidi(lang === 'ar' ? step.title_ar : step.title_en));
		this.counter.textContent = this.t('step', { n: index + 1, total: scenario.steps.length });
		this.note.replaceChildren(...this.bidi(lang === 'ar' ? step.note_ar : step.note_en));
		this.prev.disabled = index === 0;
		this.next.disabled = index === scenario.steps.length - 1;

		this.grid.replaceChildren(
			...order.map((col) => {
				const calls = step.calls[col];
				const list = this.el('ol', { class: 'calls', dir: 'ltr' });
				if (calls.length === 0) list.append(this.el('li', { class: 'none', dir: this.isRtl ? 'rtl' : 'ltr' }, this.t('none')));
				for (const call of calls) list.append(this.el('li', {}, this.el('code', { dir: 'ltr' }, call)));
				const card = this.el('section', { class: 'col', 'data-col': col }, this.el('h5', {}, columns[col][lang]), list);
				if (step.verify?.includes(col)) card.append(this.el('span', { class: 'na-verify-inline', title: this.t('verifyTitle') }, this.t('verify')));
				return card;
			}),
		);
	}
}

define('na-lifecycle-stepper', LifecycleStepper);
