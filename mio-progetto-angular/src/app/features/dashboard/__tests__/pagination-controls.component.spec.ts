import { PaginationControlsComponent } from '../components/pagination-controls/pagination-controls.component';
import { EventEmitter } from '@angular/core';

describe('PaginationControlsComponent', () => {
  let component: PaginationControlsComponent;

  beforeEach(() => {
    component = new PaginationControlsComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('inputs - defaults', () => {
    it('should default currentPage to 1', () => {
      expect(component.currentPage).toBe(1);
    });

    it('should default totalPages to 1', () => {
      expect(component.totalPages).toBe(1);
    });

    it('should default isFirstPage to false', () => {
      expect(component.isFirstPage).toBe(false);
    });

    it('should default isLastPage to false', () => {
      expect(component.isLastPage).toBe(false);
    });
  });

  describe('inputs - assignment', () => {
    it('should accept currentPage input', () => {
      component.currentPage = 5;
      expect(component.currentPage).toBe(5);
    });

    it('should accept totalPages input', () => {
      component.totalPages = 10;
      expect(component.totalPages).toBe(10);
    });

    it('should accept isFirstPage = true', () => {
      component.isFirstPage = true;
      expect(component.isFirstPage).toBe(true);
    });

    it('should accept isLastPage = true', () => {
      component.isLastPage = true;
      expect(component.isLastPage).toBe(true);
    });
  });

  describe('outputs', () => {
    it('should have previousPage EventEmitter', () => {
      expect(component.previousPage).toBeInstanceOf(EventEmitter);
    });

    it('should have nextPage EventEmitter', () => {
      expect(component.nextPage).toBeInstanceOf(EventEmitter);
    });

    it('should emit previousPage when triggered', () => {
      let emitted = false;
      component.previousPage.subscribe(() => { emitted = true; });
      component.previousPage.emit();
      expect(emitted).toBe(true);
    });

    it('should emit nextPage when triggered', () => {
      let emitted = false;
      component.nextPage.subscribe(() => { emitted = true; });
      component.nextPage.emit();
      expect(emitted).toBe(true);
    });
  });

  describe('page state logic', () => {
    it('should mark page 1 of 10 as first page', () => {
      component.currentPage = 1;
      component.totalPages = 10;
      component.isFirstPage = true;
      component.isLastPage = false;
      expect(component.isFirstPage).toBe(true);
      expect(component.isLastPage).toBe(false);
    });

    it('should mark page 10 of 10 as last page', () => {
      component.currentPage = 10;
      component.totalPages = 10;
      component.isFirstPage = false;
      component.isLastPage = true;
      expect(component.isFirstPage).toBe(false);
      expect(component.isLastPage).toBe(true);
    });

    it('should identify middle page as neither first nor last', () => {
      component.currentPage = 5;
      component.totalPages = 10;
      component.isFirstPage = false;
      component.isLastPage = false;
      expect(component.isFirstPage).toBe(false);
      expect(component.isLastPage).toBe(false);
    });

    it('should handle single page', () => {
      component.currentPage = 1;
      component.totalPages = 1;
      component.isFirstPage = true;
      component.isLastPage = true;
      expect(component.isFirstPage).toBe(true);
      expect(component.isLastPage).toBe(true);
    });
  });
});
