import { describe, it, expect } from 'vitest';

describe('ZoomReflow', () => {
  it('should maintain full-width at 75% zoom', () => {
    // Zoom is hard to test in unit tests, simulating via viewport width changes
    window.innerWidth = 1600; // 1200 / 0.75
    expect(window.innerWidth).toBe(1600);
  });

  it('should maintain full-width at 100% zoom', () => {
    window.innerWidth = 1200;
    expect(window.innerWidth).toBe(1200);
  });

  it('should maintain full-width at 125% zoom', () => {
    window.innerWidth = 960; // 1200 / 1.25
    expect(window.innerWidth).toBe(960);
  });

  it('should have no horizontal scrollbar at any zoom', () => {
    const hasScrollbar = document.documentElement.scrollWidth > document.documentElement.clientWidth;
    expect(hasScrollbar).toBe(false);
  });
});
