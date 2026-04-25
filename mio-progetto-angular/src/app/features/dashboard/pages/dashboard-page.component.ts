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
    <div class="min-h-screen bg-white">
      <!-- Page container with vertical scrolling -->
      <div class="flex flex-col h-screen overflow-y-auto">
        <!-- Intro section -->
        <app-dashboard-intro />

        <!-- Grid section with pagination -->
        <div class="flex-1 flex flex-col px-6 pb-6 gap-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 class="text-lg font-semibold text-gray-900">Data Grid</h2>
            
            <!-- Page size selector (right side) -->
            <app-page-size-selector
              [currentPageSize]="pageSizeSignal()"
              (pageSizeChange)="onPageSizeChange($event)"
            />
          </div>

          <!-- Pagination controls (top) -->
          <app-pagination-controls
            [currentPage]="paginationState().currentPage"
            [totalPages]="paginationState().totalPages"
            [isFirstPage]="paginationState().isFirstPage"
            [isLastPage]="paginationState().isLastPage"
            (previousPage)="goToPreviousPage()"
            (nextPage)="goToNextPage()"
          />

          <!-- Grid -->
          <app-grid
            [rows]="pageData()"
            class="flex-1"
          />

          <!-- Pagination info -->
          <div class="mt-2 text-center text-sm text-gray-600">
            Page {{ paginationState().currentPage }} of {{ paginationState().totalPages }} 
            ({{ pageSizeSignal() }} rows per page)
          </div>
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
