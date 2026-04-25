import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../services/mock-data.service';
import { PaginationService } from '../services/pagination.service';
import { GridRow } from '../models/grid.model';
import { GridComponent } from '../components/grid/grid.component';
import { PaginationControlsComponent } from '../components/pagination-controls/pagination-controls.component';
import { PageSizeSelectorComponent } from '../components/page-size-selector/page-size-selector.component';
import { DashboardIntroComponent } from '../components/dashboard-intro/dashboard-intro.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    GridComponent,
    PaginationControlsComponent,
    PageSizeSelectorComponent,
    DashboardIntroComponent,
  ],
  template: `
    <!-- h-[90vh]: dashboard occupies 90% of the viewport height -->
    <div class="h-[90vh] flex flex-col bg-gray-50">

      <!-- Intro: shrinks to its natural content height -->
      <app-dashboard-intro />

      <!-- Grid section: flex-1 + min-h-0 so it takes all remaining height without overflow -->
      <div class="flex-1 min-h-0 flex flex-col px-6 pt-4 pb-4 gap-3">

        <!-- Title + page size selector: fixed height, does not grow -->
        <div class="flex-shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 class="text-lg font-semibold text-gray-900">Data Grid</h2>
          <app-page-size-selector
            [currentPageSize]="pageSizeSignal()"
            (pageSizeChange)="onPageSizeChange($event)"
          />
        </div>

        <!-- Pagination controls: fixed height -->
        <div class="flex-shrink-0">
          <app-pagination-controls
            [currentPage]="paginationState().currentPage"
            [totalPages]="paginationState().totalPages"
            [isFirstPage]="paginationState().isFirstPage"
            [isLastPage]="paginationState().isLastPage"
            (previousPage)="goToPreviousPage()"
            (nextPage)="goToNextPage()"
          />
        </div>

        <!-- Grid wrapper: flex-1 + min-h-0 = fills remaining height, allows shrinking -->
        <div class="flex-1 min-h-0">
          <app-grid [rows]="pageData()" />
        </div>

        <!-- Page info: fixed height -->
        <div class="flex-shrink-0 text-center text-sm text-gray-500">
          Page {{ paginationState().currentPage }} of {{ paginationState().totalPages }}
          &nbsp;&middot;&nbsp; {{ pageSizeSignal() }} rows per page
        </div>

      </div>
    </div>
  `,
  styles: [],
})
export class DashboardPageComponent implements OnInit {
  private mockDataService = inject(MockDataService);
  private paginationService = inject(PaginationService);

  // Signals
  currentPageSignal = signal(1);
  pageSizeSignal = signal(10);
  allDataSignal = signal<GridRow[]>([]);

  // Computed signals
  pageData = computed(() =>
    this.paginationService.sliceData(
      this.allDataSignal(),
      this.currentPageSignal(),
      this.pageSizeSignal(),
    ),
  );

  paginationState = computed(() =>
    this.paginationService.getPaginationState(
      this.currentPageSignal(),
      this.allDataSignal().length,
      this.pageSizeSignal(),
    ),
  );

  ngOnInit(): void {
    // Load mock data
    const data = this.mockDataService.generateRows(100);
    this.allDataSignal.set(data);
  }

  onPageSizeChange(newSize: number): void {
    this.pageSizeSignal.set(newSize);
    // Reset to page 1 when page size changes
    this.currentPageSignal.set(1);
  }

  goToPreviousPage(): void {
    const current = this.currentPageSignal();
    if (current > 1) {
      this.currentPageSignal.set(current - 1);
    }
  }

  goToNextPage(): void {
    const current = this.currentPageSignal();
    const total = this.paginationState().totalPages;
    if (current < total) {
      this.currentPageSignal.set(current + 1);
    }
  }
}
