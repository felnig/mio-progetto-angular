import { TestBed } from '@angular/core/testing';
import { PaginationService } from '../services/pagination.service';
import { MockDataService } from '../services/mock-data.service';
import { GridRow } from '../models/grid.model';

describe('PaginationService', () => {
  let service: PaginationService;
  let mockDataService: MockDataService;
  let testData: GridRow[];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaginationService);
    mockDataService = TestBed.inject(MockDataService);
    testData = mockDataService.generateRows(100);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('calculateOffset', () => {
    it('should return 0 for page 1', () => {
      expect(service.calculateOffset(1, 10)).toBe(0);
    });

    it('should return 10 for page 2 with pageSize 10', () => {
      expect(service.calculateOffset(2, 10)).toBe(10);
    });

    it('should return 20 for page 3 with pageSize 10', () => {
      expect(service.calculateOffset(3, 10)).toBe(20);
    });

    it('should handle different page sizes', () => {
      expect(service.calculateOffset(2, 20)).toBe(20);
      expect(service.calculateOffset(3, 20)).toBe(40);
    });

    it('should clamp page to minimum of 1', () => {
      expect(service.calculateOffset(0, 10)).toBe(0);
      expect(service.calculateOffset(-1, 10)).toBe(0);
    });
  });

  describe('sliceData', () => {
    it('should return first 10 rows for page 1', () => {
      const result = service.sliceData(testData, 1, 10);
      expect(result.length).toBe(10);
      expect(result[0].id).toBe(1);
      expect(result[9].id).toBe(10);
    });

    it('should return rows 11-20 for page 2', () => {
      const result = service.sliceData(testData, 2, 10);
      expect(result.length).toBe(10);
      expect(result[0].id).toBe(11);
      expect(result[9].id).toBe(20);
    });

    it('should return rows 91-100 for page 10 with 100 rows', () => {
      const result = service.sliceData(testData, 10, 10);
      expect(result.length).toBe(10);
      expect(result[0].id).toBe(91);
      expect(result[9].id).toBe(100);
    });

    it('should return empty array for page beyond data range', () => {
      const result = service.sliceData(testData, 11, 10);
      expect(result.length).toBe(0);
    });

    it('should return correct subset for different page sizes', () => {
      const result = service.sliceData(testData, 1, 20);
      expect(result.length).toBe(20);
      expect(result[0].id).toBe(1);
      expect(result[19].id).toBe(20);
    });
  });

  describe('getPaginationState', () => {
    it('should return correct state for page 1', () => {
      const state = service.getPaginationState(1, 100, 10);
      expect(state.currentPage).toBe(1);
      expect(state.pageSize).toBe(10);
      expect(state.totalPages).toBe(10);
      expect(state.isFirstPage).toBe(true);
      expect(state.isLastPage).toBe(false);
      expect(state.offset).toBe(0);
    });

    it('should return correct state for page 5', () => {
      const state = service.getPaginationState(5, 100, 10);
      expect(state.currentPage).toBe(5);
      expect(state.pageSize).toBe(10);
      expect(state.totalPages).toBe(10);
      expect(state.isFirstPage).toBe(false);
      expect(state.isLastPage).toBe(false);
      expect(state.offset).toBe(40);
    });

    it('should return correct state for last page', () => {
      const state = service.getPaginationState(10, 100, 10);
      expect(state.currentPage).toBe(10);
      expect(state.pageSize).toBe(10);
      expect(state.totalPages).toBe(10);
      expect(state.isFirstPage).toBe(false);
      expect(state.isLastPage).toBe(true);
      expect(state.offset).toBe(90);
    });

    it('should clamp invalid page to valid range', () => {
      const state = service.getPaginationState(15, 100, 10);
      expect(state.currentPage).toBe(10);
      expect(state.isLastPage).toBe(true);
    });

    it('should clamp negative page to 1', () => {
      const state = service.getPaginationState(-1, 100, 10);
      expect(state.currentPage).toBe(1);
      expect(state.isFirstPage).toBe(true);
    });

    it('should calculate correct total pages', () => {
      const state = service.getPaginationState(1, 95, 10);
      expect(state.totalPages).toBe(10);

      const state2 = service.getPaginationState(1, 105, 10);
      expect(state2.totalPages).toBe(11);
    });

    it('should handle single page of data', () => {
      const state = service.getPaginationState(1, 5, 10);
      expect(state.totalPages).toBe(1);
      expect(state.isFirstPage).toBe(true);
      expect(state.isLastPage).toBe(true);
    });
  });
});
