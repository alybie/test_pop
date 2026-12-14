import { useSyncExternalStore } from "react";

export function createImmersiveStore() {
  const initial = { near: false, talking: false, line: 0 };
  let state = initial;
  const listeners = new Set();
  const joystick = { x: 0, z: 0 };

  const emit = () => listeners.forEach((listener) => listener());

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const getState = () => state;

  const set = (patch) => {
    state = { ...state, ...patch };
    emit();
  };

  const talk = (open) => set({ talking: open, line: 0 });

  const reset = () => {
    state = initial;
    joystick.x = 0;
    joystick.z = 0;
    emit();
  };

  return { joystick, subscribe, getState, set, talk, reset };
}

export function useImmersiveState(store) {
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}