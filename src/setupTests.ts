import "@testing-library/jest-dom";

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: NoopObserver,
});

Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  value: NoopObserver,
});
