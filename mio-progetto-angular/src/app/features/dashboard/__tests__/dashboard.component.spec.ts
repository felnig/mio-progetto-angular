import { DashboardComponent } from '../dashboard.component';
import { MockDataService } from '../services/mock-data.service';
import { PaginationService } from '../services/pagination.service';
import { vi } from 'vitest';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let mockDataService: MockDataService;
  let paginationService: PaginationService;

  beforeEach(() => {
    mockDataService = new MockDataService();
    paginationService = new PaginationService();
    component = new DashboardComponent();
    // Inject dependencies manually
    (component as any).mockDataService = mockDataService;
    (component as any).paginationService = paginationService;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('initial state', () => {
    it('should start with empty allDataSignal', () => {
      expect(component.allDataSignal()).toEqual([]);
    });

    it('should start on page 1', () => {
      expect(component.currentPageSignal()).toBe(1);
    });
  });

  describe('ngOnInit', () => {
    it('should load 100 mock data rows on init', () => {
      component.ngOnInit();
      expect(component.allDataSignal().length).toBe(100);
    });

    it('should set page 1 as current page after init', () => {
      component.ngOnInit();
      expect(component.currentPageSignal()).toBe(1);
    });
  });

  describe('computed pageData', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should return 10 rows for page 1', () => {
      expect(component.pageData().length).toBe(10);
    });

    it('should return first 10 rows on page 1', () => {
      const data = component.pageData();
      expect(data[0].id).toBe(1);
      expect(data[9].id).toBe(10);
    });

    it('should return rows 11-20 on page 2', () => {
      component.currentPageSignal.set(2);
      const data = component.pageData();
      expect(data[0].id).toBe(11);
      expect(data[9].id).toBe(20);
    });

    it('should return rows 91-100 on page 10', () => {
      component.currentPageSignal.set(10);
      const data = component.pageData();
      expect(data[0].id).toBe(91);
      expect(data[9].id).toBe(100);
    });
  });

  describe('computed paginationState', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should report isFirstPage=true on page 1', () => {
      expect(component.paginationState().isFirstPage).toBe(true);
    });

    it('should report isFirstPage=false on page 2', () => {
      component.currentPageSignal.set(2);
      expect(component.paginationState().isFirstPage).toBe(false);
    });

    it('should report isLastPage=true on page 10', () => {
      component.currentPageSignal.set(10);
      expect(component.paginationState().isLastPage).toBe(true);
    });

    it('should report 10 total pages for 100 rows', () => {
      expect(component.paginationState().totalPages).toBe(10);
    });

    it('should report correct currentPage', () => {
      component.currentPageSignal.set(5);
      expect(component.paginationState().currentPage).toBe(5);
    });
  });

  describe('navigation methods', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should advance to page 2 on goToNextPage', () => {
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(2);
    });

    it('should not advance beyond page 10', () => {
      component.currentPageSignal.set(10);
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(10);
    });

    it('should go back to page 1 from page 2', () => {
      component.currentPageSignal.set(2);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(1);
    });

    it('should not go before page 1', () => {
      component.currentPageSignal.set(1);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(1);
    });

    it('should navigate forward and backward correctly', () => {
      component.goToNextPage();
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(3);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(2);
    });

    it('should navigate through all 10 pages', () => {
      for (let i = 1; i < 10; i++) {
        component.goToNextPage();
      }
      expect(component.currentPageSignal()).toBe(10);
    });
  });
});


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should load 100 mock data rows on init', () => {
      fixture.detectChanges();
      expect(component.allDataSignal().length).toBe(100);
    });

    it('should initialize currentPage to 1', () => {
      fixture.detectChanges();
      expect(component.currentPageSignal()).toBe(1);
    });

    it('should set data from MockDataService', () => {
      const spy = vi.spyOn(mockDataService, 'generateRows');
      fixture.detectChanges();
      expect(spy).toHaveBeenCalledWith(100);
    });
  });

  describe('pagination', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should compute correct page data for page 1', () => {
      const pageData = component.pageData();
      expect(pageData.length).toBe(10);
      expect(pageData[0].id).toBe(1);
      expect(pageData[9].id).toBe(10);
    });

    it('should compute correct page data for page 2', () => {
      component.currentPageSignal.set(2);
      const pageData = component.pageData();
      expect(pageData.length).toBe(10);
      expect(pageData[0].id).toBe(11);
      expect(pageData[9].id).toBe(20);
    });

    it('should compute correct pagination state for page 1', () => {
      const state = component.paginationState();
      expect(state.currentPage).toBe(1);
      expect(state.totalPages).toBe(10);
      expect(state.isFirstPage).toBe(true);
      expect(state.isLastPage).toBe(false);
    });

    it('should compute correct pagination state for last page', () => {
      component.currentPageSignal.set(10);
      const state = component.paginationState();
      expect(state.currentPage).toBe(10);
      expect(state.isFirstPage).toBe(false);
      expect(state.isLastPage).toBe(true);
    });
  });

  describe('navigation', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should go to previous page when not on first page', () => {
      component.currentPageSignal.set(2);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(1);
    });

    it('should not go before first page', () => {
      component.currentPageSignal.set(1);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(1);
    });

    it('should go to next page when not on last page', () => {
      component.currentPageSignal.set(1);
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(2);
    });

    it('should not go beyond last page', () => {
      component.currentPageSignal.set(10);
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(10);
    });

    it('should navigate multiple pages sequentially', () => {
      expect(component.currentPageSignal()).toBe(1);
      component.goToNextPage();
      component.goToNextPage();
      expect(component.currentPageSignal()).toBe(3);
      component.goToPreviousPage();
      expect(component.currentPageSignal()).toBe(2);
    });
  });

  describe('rendering', () => {
    it('should render without errors', () => {
      fixture.detectChanges();
      expect(fixture.nativeElement).toBeTruthy();
    });

    it('should render page structure', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('app-dashboard-intro')).toBeTruthy();
      expect(compiled.querySelector('app-grid')).toBeTruthy();
      expect(compiled.querySelector('app-pagination-controls')).toBeTruthy();
    });

    it('should display correct current page in template', () => {
      fixture.detectChanges();
      const pageText = fixture.nativeElement.querySelector('[class*="text-center"]');
      expect(pageText?.textContent).toContain('Page 1 of 10');
    });
  });
});
