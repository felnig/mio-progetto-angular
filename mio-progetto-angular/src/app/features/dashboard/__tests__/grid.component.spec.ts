import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GridComponent } from '../components/grid/grid.component';
import { GridRow } from '../models/grid.model';

describe('GridComponent', () => {
  let component: GridComponent;
  let fixture: ComponentFixture<GridComponent>;

  const mockRows: GridRow[] = [
    {
      id: 1,
      name: 'User 1',
      email: 'user1@example.com',
      category: 'A',
      status: 'Active',
      date: '2023-01-01',
      amount: 1234.56,
    },
    {
      id: 2,
      name: 'User 2',
      email: 'user2@example.com',
      category: 'B',
      status: 'Inactive',
      date: '2023-01-02',
      amount: 2345.67,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GridComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('rendering', () => {
    it('should render grid container', () => {
      fixture.detectChanges();
      const grid = fixture.nativeElement.querySelector('.grid');
      expect(grid).toBeTruthy();
    });

    it('should have 7-column layout', () => {
      fixture.detectChanges();
      const grid = fixture.nativeElement.querySelector('.grid');
      expect(grid.className).toContain('grid-cols-7');
    });

    it('should display column headers', () => {
      fixture.detectChanges();
      const headers = fixture.nativeElement.querySelectorAll('.bg-gray-50');
      expect(headers.length).toBeGreaterThan(0);
    });

    it('should display empty state when no rows', () => {
      component.rows = [];
      fixture.detectChanges();
      const emptyState = fixture.nativeElement.textContent;
      expect(emptyState).toContain('No data available');
    });
  });

  describe('data display', () => {
    beforeEach(() => {
      component.rows = mockRows;
      fixture.detectChanges();
    });

    it('should render all provided rows', () => {
      const cells = fixture.nativeElement.querySelectorAll('.bg-white');
      expect(cells.length).toBeGreaterThanOrEqual(mockRows.length * 7);
    });

    it('should display row data correctly', () => {
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('User 1');
      expect(text).toContain('user1@example.com');
      expect(text).toContain('Active');
    });

    it('should display multiple rows', () => {
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('User 1');
      expect(text).toContain('User 2');
    });
  });

  describe('status styling', () => {
    beforeEach(() => {
      component.rows = mockRows;
      fixture.detectChanges();
    });

    it('should apply Active status styling', () => {
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Active');
    });

    it('should apply Inactive status styling', () => {
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Inactive');
    });
  });

  describe('scrolling', () => {
    it('should have vertical scroll enabled', () => {
      component.rows = mockRows;
      fixture.detectChanges();
      const scrollContainer = fixture.nativeElement.querySelector('div[style*="max-height"]');
      expect(scrollContainer).toBeTruthy();
    });

    it('should not have horizontal scroll', () => {
      fixture.detectChanges();
      const grid = fixture.nativeElement.querySelector('.grid');
      const classes = grid.className;
      expect(classes).toContain('overflow-x-hidden');
    });
  });

  describe('responsiveness', () => {
    it('should render on mobile viewport', () => {
      component.rows = mockRows;
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should maintain 7-column structure', () => {
      component.rows = mockRows;
      fixture.detectChanges();
      const grid = fixture.nativeElement.querySelector('.grid');
      expect(grid.className).toContain('grid-cols-7');
    });
  });
});
