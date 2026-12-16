import React, {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useSyncExternalStore,
} from 'react';
import {
	MOTION_STORAGE_KEY,
	MotionOverride,
	REDUCED_MOTION,
	prefersReducedMotion,
	readMotionOverride,
	watchMedia,
	writeMotionOverride,
} from '@/lib/motion';

export interface MotionPreferenceValue {
	/** True when decorative motion should be paused (via user toggle or OS preference). */
	paused: boolean;
	/** True after client-side hydration has resolved localStorage and matchMedia. */
	ready: boolean;
	/** Toggles between paused and running and persists the explicit user override. */
	toggle: () => void;
}

const MotionPreferenceContext = createContext<MotionPreferenceValue>({
	paused: false,
	ready: false,
	toggle: () => {},
});

const listeners = new Set<() => void>();
let cleanupExternal: (() => void) | null = null;
let memoryOverride: MotionOverride | null = null;

function emitChange() {
	listeners.forEach(listener => listener());
}

function subscribeMotion(listener: () => void): () => void {
	if (listeners.size === 0 && typeof window !== 'undefined') {
		const unwatch = watchMedia([REDUCED_MOTION], emitChange);
		const onStorage = (e: StorageEvent) => {
			if (e.key === null || e.key === MOTION_STORAGE_KEY) {
				memoryOverride = readMotionOverride();
				emitChange();
			}
		};
		window.addEventListener('storage', onStorage);
		cleanupExternal = () => {
			unwatch();
			window.removeEventListener('storage', onStorage);
		};
	}
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
		if (listeners.size === 0 && cleanupExternal) {
			cleanupExternal();
			cleanupExternal = null;
		}
	};
}

function getPausedSnapshot(): boolean {
	const override = readMotionOverride() ?? memoryOverride;
	if (override !== null) return override === 'paused';
	return prefersReducedMotion();
}

const getServerPausedSnapshot = () => false;
const subscribeNoop = () => () => {};
const getClientReadySnapshot = () => true;
const getServerReadySnapshot = () => false;

export function MotionPreferenceProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const paused = useSyncExternalStore(
		subscribeMotion,
		getPausedSnapshot,
		getServerPausedSnapshot
	);
	const ready = useSyncExternalStore(
		subscribeNoop,
		getClientReadySnapshot,
		getServerReadySnapshot
	);

	const toggle = useCallback(() => {
		const next: MotionOverride = getPausedSnapshot() ? 'running' : 'paused';
		memoryOverride = next;
		writeMotionOverride(next);
		emitChange();
	}, []);

	const value = useMemo(
		() => ({ paused, ready, toggle }),
		[paused, ready, toggle]
	);

	return (
		<MotionPreferenceContext.Provider value={value}>
			{children}
		</MotionPreferenceContext.Provider>
	);
}

export function useMotionPreference(): MotionPreferenceValue {
	return useContext(MotionPreferenceContext);
}
