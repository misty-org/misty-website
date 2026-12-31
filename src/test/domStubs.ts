import { vi } from "vitest";

type MediaListener = (event: MediaQueryListEvent) => void;

export function stubMatchMedia(matches: (query: string) => boolean = () => false) {
  const lists: { query: string; listeners: Set<MediaListener>; list: MediaQueryList }[] = [];
  let decide = matches;
  const matchMedia = vi.fn((query: string) => {
    const listeners = new Set<MediaListener>();
    const list = {
      get matches() {
        return decide(query);
      },
      media: query,
      onchange: null,
      addEventListener: (_type: string, listener: MediaListener) => listeners.add(listener),
      removeEventListener: (_type: string, listener: MediaListener) => listeners.delete(listener),
      addListener: (listener: MediaListener) => listeners.add(listener),
      removeListener: (listener: MediaListener) => listeners.delete(listener),
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;
    lists.push({ query, listeners, list });
    return list;
  });
  vi.stubGlobal("matchMedia", matchMedia);
  return {
    matchMedia,
    set(next: (query: string) => boolean) {
      decide = next;
      for (const { listeners, list } of lists) {
        for (const listener of [...listeners]) listener({ matches: list.matches } as MediaQueryListEvent);
      }
    },
    listenerCount() {
      return lists.reduce((sum, { listeners }) => sum + listeners.size, 0);
    },
  };
}

export function stubResizeObserver() {
  const observers: { callback: ResizeObserverCallback; targets: Element[]; disconnected: boolean }[] = [];
  class FakeResizeObserver {
    private entry: (typeof observers)[number];
    constructor(callback: ResizeObserverCallback) {
      this.entry = { callback, targets: [], disconnected: false };
      observers.push(this.entry);
    }
    observe(target: Element) {
      this.entry.targets.push(target);
    }
    unobserve() {}
    disconnect() {
      this.entry.disconnected = true;
    }
  }
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  return {
    observers,
    fire() {
      for (const observer of observers) {
        if (!observer.disconnected) observer.callback([], observer as unknown as ResizeObserver);
      }
    },
  };
}

export function stubIntersectionObserver() {
  const observers: {
    callback: IntersectionObserverCallback;
    targets: Set<Element>;
    disconnected: boolean;
  }[] = [];
  class FakeIntersectionObserver {
    private entry: (typeof observers)[number];
    constructor(callback: IntersectionObserverCallback) {
      this.entry = { callback, targets: new Set(), disconnected: false };
      observers.push(this.entry);
    }
    observe(target: Element) {
      this.entry.targets.add(target);
    }
    unobserve(target: Element) {
      this.entry.targets.delete(target);
    }
    disconnect() {
      this.entry.disconnected = true;
      this.entry.targets.clear();
    }
    takeRecords() {
      return [];
    }
  }
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  return {
    observers,
    show(target: Element, isIntersecting = true) {
      for (const observer of observers) {
        if (observer.disconnected || !observer.targets.has(target)) continue;
        observer.callback(
          [{ target, isIntersecting } as IntersectionObserverEntry],
          observer as unknown as IntersectionObserver,
        );
      }
    },
    watching(target: Element) {
      return observers.some((observer) => !observer.disconnected && observer.targets.has(target));
    },
  };
}

export function stubAnimationFrames() {
  let next = 1;
  const queue = new Map<number, FrameRequestCallback>();
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    const id = next++;
    queue.set(id, callback);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    queue.delete(id);
  });
  return {
    pending() {
      return queue.size;
    },
    flush(now = performance.now()) {
      const callbacks = [...queue.values()];
      queue.clear();
      for (const callback of callbacks) callback(now);
    },
  };
}

export function setScrollY(value: number) {
  Object.defineProperty(window, "scrollY", { value, configurable: true, writable: true });
}
