import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from './services/mock-data.service';
import { PaginationService } from './services/pagination.service';
import { GridRow } from './models/grid.model';
import { GridComponent } from './components/grid/grid.component';
import { PaginationControlsComponent } from './components/pagination-controls/pagination-controls.component';
import { DashboardIntroComponent } from './components/dashboard-intro/dashboard-intro.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    GridComponent,
    PaginationControlsComponent,
    DashboardIntroComponent,
  ],
  template: `
    <div class="min-h-screen bg-white flex flex-col">
      <!-- Page wrapper with vertical scroll -->
      <div class="flex flex-col h-screen overflow-y-auto">
        <!-- Intro section (non-scrolling header-like) -->
        <app-dashboard-intro />

        <!-- Main content section with grid and pagination -->
        <div class="flex-1 flex flex-col px-4 sm:px-6 pb-6 pt-6 overflow-y-auto">
          <h2 class="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Data Grid</h2>

          <!-- Pagination controls (top) -->
          <app-pagination-controls
            [currentPage]="paginationState().currentPage"
            [totalPages]="paginationState().totalPages"
            [isFirstPage]="paginationState().isFirstPage"
            [isLastPage]="paginationState().isLastPage"
            (previousPage)="goToPreviousPage()"
            (nextPage)="goToNextPage()"
            class="mb-4"
          />

          <!-- Grid -->
          <app-grid
            [rows]="pageData()"
            class="flex-1 mb-4"
          />

          <!-- Pagination info -->
          <div class="text-center text-sm text-gray-600">
            Page {{ paginationState().currentPage }} of {{ paginationState().totalPages }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class DashboardComponent implements OnInit {
  private mockDataService = inject(MockDataService);
  private paginationService = inject(PaginationService);

  // Signals for state management
  currentPageSignal = signal(1);
  allDataSignal = signal<GridRow[]>([]);

  // Computed signals for derived state
  pageData = computed(() =>
    this.paginationService.sliceData(
      this.allDataSignal(),
      this.currentPageSignal(),
      10,
    ),
  );

  paginationState = computed(() =>
    this.paginationService.getPaginationState(
      this.currentPageSignal(),
      this.allDataSignal().length,
      10,
    ),
  );

  ngOnInit(): void {
    // Load mock data
    const data = this.mockDataService.generateRows(100);
    this.allDataSignal.set(data);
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
