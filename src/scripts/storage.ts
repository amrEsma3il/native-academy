// localStorage under one namespace. Every access is guarded: storage can be
// blocked (private mode, disabled site data) and the page must still work.
const PREFIX = 'na:v1:';

export const keys = {
	lang: () => `${PREFIX}lang`,
	lessonDone: (lesson: string) => `${PREFIX}done:${lesson}`,
	task: (lesson: string, id: string) => `${PREFIX}task:${lesson}:${id}`,
	quiz: (lesson: string) => `${PREFIX}quiz:${lesson}`,
	widget: (name: string, id: string) => `${PREFIX}widget:${name}:${id}`,
	lastLesson: () => `${PREFIX}last`,
};

export function readJson<T>(key: string, fallback: T): T {
	try {
		const raw = window.localStorage.getItem(key);
		return raw === null ? fallback : (JSON.parse(raw) as T);
	} catch {
		return fallback;
	}
}

export function writeJson(key: string, value: unknown): boolean {
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
		return true;
	} catch {
		return false;
	}
}

export function remove(key: string): void {
	try {
		window.localStorage.removeItem(key);
	} catch {
		/* storage blocked: nothing to remove */
	}
}

/** Every saved key of this site (for the dashboard and the reset button). */
export function allKeys(): string[] {
	try {
		return Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX));
	} catch {
		return [];
	}
}

export function storageAvailable(): boolean {
	try {
		const probe = `${PREFIX}probe`;
		window.localStorage.setItem(probe, '1');
		window.localStorage.removeItem(probe);
		return true;
	} catch {
		return false;
	}
}
