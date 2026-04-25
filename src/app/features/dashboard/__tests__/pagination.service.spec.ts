import { describe, it, expect } from 'vitest';
import { PaginationService } from '../services/pagination.service';

describe('PaginationService', () => {
  const service = new PaginationService();

  it('should calculate offset correctly', () => {
    expect(service.calculateOffset(1, 10)).toBe(0);
    expect(service.calculateOffset(2, 10)).toBe(10);
    expect(service.calculateOffset(3, 10)).toBe(20);
  });

  it('should slice data correctly', () => {
    const data = Array.from({ length: 50 }, (_, i) => i);
    const sliced = service.sliceData(data, 0, 10);
    expect(sliced.length).toBe(10);
    expect(sliced[0]).toBe(0);
    expect(sliced[9]).toBe(9);
  });

  it('should determine pagination state correctly', () => {
    const state = service.getPaginationState(1, 10, 100);
    expect(state.isFirstPage).toBe(true);
    expect(state.isLastPage).toBe(false);

    const lastPageState = service.getPaginationState(10, 10, 100);
    expect(lastPageState.isFirstPage).toBe(false);
    expect(lastPageState.isLastPage).toBe(true);
  });

  it('should calculate total pages correctly', () => {
    expect(service.calculateTotalPages(100, 10)).toBe(10);
    expect(service.calculateTotalPages(105, 10)).toBe(11);
    expect(service.calculateTotalPages(0, 10)).toBe(0);
  });

  it('should handle edge cases for invalid pages', () => {
    expect(service.isValidPage(1, 10)).toBe(true);
    expect(service.isValidPage(0, 10)).toBe(false);
    expect(service.isValidPage(11, 10)).toBe(false);
  });

  it('should handle negative numbers gracefully', () => {
    expect(service.calculateOffset(-1, 10)).toBe(0);
    expect(service.calculateTotalPages(-10, 10)).toBe(0);
  });
});
