import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from '../dashboard.component';
import { MockDataService } from '../services/mock-data.service';
import { PaginationService } from '../services/pagination.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockDataService: MockDataService;
  let paginationService: PaginationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [MockDataService, PaginationService],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    mockDataService = TestBed.inject(MockDataService);
    paginationService = TestBed.inject(PaginationService);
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
      const spy = spyOn(mockDataService, 'generateRows').and.callThrough();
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
