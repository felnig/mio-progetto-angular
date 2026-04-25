import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../../core/services/mock-data.service';
import { PaginationService } from '../../../core/services/pagination.service';
import { GridComponent } from '../../../shared/components/grid/grid.component';
import { DashboardIntroComponent } from '../components/dashboard-intro/dashboard-intro.component';
import { PaginationControlsComponent } from '../../../shared/components/pagination-controls/pagination-controls.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, GridComponent, DashboardIntroComponent, PaginationControlsComponent],
  templateUrl: './dashboard-page.component.html'
})
export class DashboardPageComponent {
  private mockDataService = inject(MockDataService);
  private paginationService = inject(PaginationService);

  currentPageSignal = signal(1);
  pageSizeSignal = signal(10);

  private allDataSignal = signal(this.mockDataService.getMockData());

  pageDataSignal = computed(() => {
    return this.paginationService.paginate(
      this.allDataSignal(),
      this.currentPageSignal(),
      this.pageSizeSignal()
    );
  });

  totalPagesSignal = computed(() => {
    return Math.ceil(this.allDataSignal().length / this.pageSizeSignal());
  });

  onPageChange(page: number): void {
    this.currentPageSignal.set(page);
  }

  onPageSizeChange(size: number): void {
    this.pageSizeSignal.set(size);
    this.currentPageSignal.set(1);
  }
}
