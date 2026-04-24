import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationControlsComponent } from '../components/pagination-controls/pagination-controls.component';

describe('PaginationControlsComponent', () => {
  let component: PaginationControlsComponent;
  let fixture: ComponentFixture<PaginationControlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationControlsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationControlsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('rendering', () => {
    it('should render previous button', () => {
      fixture.detectChanges();
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons.length).toBe(2);
    });

    it('should render next button', () => {
      fixture.detectChanges();
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[1].textContent).toContain('Next');
    });

    it('should display current page information', () => {
      component.currentPage = 3;
      component.totalPages = 10;
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Page');
      expect(text).toContain('3');
      expect(text).toContain('10');
    });
  });

  describe('button states', () => {
    it('should disable previous button on first page', () => {
      component.isFirstPage = true;
      fixture.detectChanges();
      const prevButton = fixture.nativeElement.querySelectorAll('button')[0];
      expect(prevButton.disabled).toBe(true);
    });

    it('should enable previous button when not on first page', () => {
      component.isFirstPage = false;
      fixture.detectChanges();
      const prevButton = fixture.nativeElement.querySelectorAll('button')[0];
      expect(prevButton.disabled).toBe(false);
    });

    it('should disable next button on last page', () => {
      component.isLastPage = true;
      fixture.detectChanges();
      const nextButton = fixture.nativeElement.querySelectorAll('button')[1];
      expect(nextButton.disabled).toBe(true);
    });

    it('should enable next button when not on last page', () => {
      component.isLastPage = false;
      fixture.detectChanges();
      const nextButton = fixture.nativeElement.querySelectorAll('button')[1];
      expect(nextButton.disabled).toBe(false);
    });
  });

  describe('button events', () => {
    it('should emit previousPage event when clicking previous button', (done) => {
      component.isFirstPage = false;
      component.previousPage.subscribe(() => {
        expect(true).toBe(true);
        done();
      });
      fixture.detectChanges();
      const prevButton = fixture.nativeElement.querySelectorAll('button')[0];
      prevButton.click();
    });

    it('should emit nextPage event when clicking next button', (done) => {
      component.isLastPage = false;
      component.nextPage.subscribe(() => {
        expect(true).toBe(true);
        done();
      });
      fixture.detectChanges();
      const nextButton = fixture.nativeElement.querySelectorAll('button')[1];
      nextButton.click();
    });

    it('should not emit event when previous button is disabled', (done) => {
      component.isFirstPage = true;
      let emitCount = 0;
      component.previousPage.subscribe(() => {
        emitCount++;
      });
      fixture.detectChanges();
      const prevButton = fixture.nativeElement.querySelectorAll('button')[0];
      expect(prevButton.disabled).toBe(true);
      // Try to click anyway
      prevButton.click();
      setTimeout(() => {
        // Even if click event fires, our template prevents navigation
        expect(emitCount).toBe(0);
        done();
      }, 100);
    });
  });

  describe('page information display', () => {
    it('should display correct page count for single page', () => {
      component.currentPage = 1;
      component.totalPages = 1;
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('1');
      expect(text).toContain('1');
    });

    it('should display correct page count for multiple pages', () => {
      component.currentPage = 5;
      component.totalPages = 10;
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('5');
      expect(text).toContain('10');
    });

    it('should update display when inputs change', () => {
      component.currentPage = 1;
      component.totalPages = 5;
      fixture.detectChanges();
      let text = fixture.nativeElement.textContent;
      expect(text).toContain('1');

      component.currentPage = 3;
      fixture.detectChanges();
      text = fixture.nativeElement.textContent;
      expect(text).toContain('3');
    });
  });
});
