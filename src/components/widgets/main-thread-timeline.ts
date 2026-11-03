// Main-thread timeline: frames at 60/90/120 Hz, and a blocking task on the
// main thread (or on a background thread). Thresholds (research/part-a.md):
// Android slow frame > 16 ms, frozen frame 700 ms–5 s, ANR: input not handled
// in 5 s (A9, A10); Apple tools report hangs from 250 ms (I8).
import { NaElement, define } from '../../scripts/na-element';

interface State {
	hz: 60 | 90 | 120;
	taskMs: number;
	background: boolean;
}

const WIDTH = 640;
const HEIGHT = 120;

class MainThreadTimeline extends NaElement<State> {
	protected readonly widgetName = 'main-thread';
	private svgRoot!: SVGSVGElement;
	private hzButtons: HTMLButtonElement[] = [];
	private slider!: HTMLInputElement;
	private sliderValue!: HTMLSpanElement;
	private bgToggle!: HTMLInputElement;
	private summary!: HTMLParagraphElement;
	private verdicts!: HTMLUListElement;

	protected initialState(): State {
		return { hz: 60, taskMs: 300, background: false };
	}

	protected setup(): void {
		const hzGroup = this.el('div', { class: 'picker', role: 'group', 'aria-label': this.t('refresh') });
		for (const hz of [60, 90, 120] as const) {
			const b = this.el('button', { type: 'button', class: 'na-button', dir: 'ltr' }, `${hz} Hz`);
			this.listen(b, 'click', () => this.setState({ hz }));
			b.dataset.hz = String(hz);
			this.hzButtons.push(b);
			hzGroup.append(b);
		}
		this.slider = this.el('input', { type: 'range', min: '0', max: '6000', step: '50', 'aria-label': this.t('task') });
		this.sliderValue = this.el('span', { class: 'readout', dir: 'ltr' });
		this.listen(this.slider, 'input', () => this.setState({ taskMs: Number(this.slider.value) }));
		const sliderLabel = this.el('label', { class: 'field' }, this.el('span', {}, this.t('task'), ' ', this.sliderValue), this.slider);
		this.bgToggle = this.el('input', { type: 'checkbox' });
		this.listen(this.bgToggle, 'change', () => this.setState({ background: this.bgToggle.checked }));
		const bgLabel = this.el('label', { class: 'na-chip toggle' }, this.bgToggle, ' ', this.t('background'));

		this.svgRoot = this.svg('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'img', class: 'timeline', 'aria-label': this.t('chartLabel') });
		const chart = this.el('div', { class: 'chart', dir: 'ltr' });
		chart.append(this.svgRoot);
		this.summary = this.el('p', { class: 'result', 'aria-live': 'polite' });
		this.verdicts = this.el('ul', { class: 'verdicts' });
		this.querySelector('[data-stage]')!.replaceChildren(
			this.el('div', { class: 'controls' }, hzGroup, bgLabel),
			sliderLabel,
			chart,
			this.summary,
			this.verdicts,
		);
	}

	protected onThemeChange(): void {
		this.render();
	}

	protected render(): void {
		const { hz, taskMs, background } = this.state;
		const budget = 1000 / hz;
		this.hzButtons.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.hz) === hz)));
		this.slider.value = String(taskMs);
		this.sliderValue.replaceChildren(...this.bidi(`${taskMs} ms`));
		this.bgToggle.checked = background;

		// Window: 100 ms before the task, the task, 200 ms after.
		const start = 100;
		const windowMs = Math.max(600, start + taskMs + 200);
		const frames = Math.ceil(windowMs / budget);
		const x = (ms: number) => (ms / windowMs) * (WIDTH - 20) + 10;
		const css = getComputedStyle(this);
		const color = {
			ok: css.getPropertyValue('--na-ok').trim() || '#6fd08c',
			bad: css.getPropertyValue('--na-bad').trim() || '#ff9b8f',
			task: css.getPropertyValue('--sl-color-accent').trim() || '#d4af37',
			text: css.getPropertyValue('--sl-color-gray-2').trim() || '#c7cedd',
			grid: css.getPropertyValue('--na-border').trim() || '#2c3550',
		};

		const nodes: SVGElement[] = [];
		const label = (text: string, lx: number, ly: number, anchor = 'start') => {
			const tEl = this.svg('text', { x: lx, y: ly, fill: color.text, 'font-size': 11, 'text-anchor': anchor });
			tEl.textContent = text;
			return tEl;
		};
		nodes.push(label(this.t('mainLane'), 10, 14));
		nodes.push(label(this.t('framesLane'), 10, 74));
		// Task block on the main thread lane (or on a background lane).
		if (taskMs > 0) {
			nodes.push(this.svg('rect', { x: x(start), y: background ? 98 : 22, width: Math.max(2, x(start + taskMs) - x(start)), height: 18, rx: 3, fill: color.task, opacity: 0.85 }));
			if (background) nodes.push(label(this.t('bgLane'), 10, 94));
		}
		// Frames: one tick per vsync; red when the main thread is busy.
		const step = (WIDTH - 20) / frames;
		const drawEach = frames <= 160;
		let missed = 0;
		for (let i = 0; i < frames; i++) {
			const t0 = i * budget;
			const busy = !background && taskMs > 0 && t0 >= start && t0 < start + taskMs;
			if (busy) missed++;
			if (drawEach || busy || i % Math.ceil(frames / 160) === 0) {
				nodes.push(this.svg('rect', { x: 10 + i * step, y: 80, width: Math.max(1, step - (drawEach ? 1.5 : 0)), height: 12, fill: busy ? color.bad : color.ok, opacity: busy ? 0.95 : 0.7 }));
			}
		}
		// Axis: 0 and window end.
		nodes.push(label('0 ms', 10, HEIGHT - 2));
		nodes.push(label(`${Math.round(windowMs)} ms`, WIDTH - 10, HEIGHT - 2, 'end'));
		this.svgRoot.replaceChildren(...nodes);

		const frozenMs = background ? 0 : taskMs;
		this.summary.replaceChildren(...this.bidi(
			background || taskMs === 0
			? this.t('smooth', { budget: budget.toFixed(1) })
			: this.t('missed', { n: missed, ms: taskMs, budget: budget.toFixed(1) }),
		));

		const items: Array<[string, 'ok' | 'warn' | 'bad']> = [];
		if (frozenMs > 0) {
			items.push(frozenMs > 700 ? [this.t('androidFrozen'), 'bad'] : [this.t('androidSlow'), 'warn']);
			if (frozenMs >= 5000) items.push([this.t('androidAnr'), 'bad']);
			items.push(frozenMs >= 250 ? [this.t('iosHang'), 'bad'] : [this.t('iosOk'), 'ok']);
			items.push([this.t('flutter'), 'warn']);
		} else {
			items.push([this.t('allOk'), 'ok']);
		}
		this.verdicts.replaceChildren(...items.map(([text, cls]) => this.el('li', { class: cls }, text)));
	}
}

define('na-main-thread-timeline', MainThreadTimeline);
