import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridRow } from '../../models/grid.model';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule],
  // :host makes the custom element a block that fills the height passed by the parent
  styles: [`:host { display: block; height: 100%; }`],
  template: `
    <!-- h-full: fills the wrapper div in the page. flex-col so the scroll area can grow -->
    <div class="h-full border border-gray-200 rounded-lg overflow-hidden flex flex-col">
      <!-- flex-1: fills remaining height. overflow-y-auto: vertical scroll. overflow-x-hidden: no h-scroll -->
      <div class="flex-1 overflow-y-auto overflow-x-hidden">
        <!-- Grid with 7 equal-width columns using CSS Grid with 1fr units -->
        <div
          class="grid gap-px bg-gray-100"
          style="grid-template-columns: repeat(7, 1fr);">
          <!-- Fixed header row -->
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10">ID</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10">Name</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10 truncate">Email</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10">Category</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10">Status</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 border-r border-gray-200 z-10">Date</div>
          <div class="sticky top-0 bg-gray-50 px-2 sm:px-3 py-2 text-xs font-semibold text-gray-900 z-10">Amount</div>

          <!-- Data rows -->
          @for (row of rows; track row.id) {
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-r border-b border-gray-200 truncate">{{ row.id }}</div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-r border-b border-gray-200 truncate">{{ row.name }}</div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-r border-b border-gray-200 truncate">{{ row.email }}</div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-r border-b border-gray-200 truncate">{{ row.category }}</div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs border-r border-b border-gray-200">
              <span
                [class]="'inline-flex px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-semibold ' +
                  (row.status === 'Active' ? 'bg-green-100 text-green-800' :
                   row.status === 'Inactive' ? 'bg-gray-100 text-gray-800' :
                   'bg-yellow-100 text-yellow-800')">
                {{ row.status }}
              </span>
            </div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-r border-b border-gray-200">{{ row.date }}</div>
            <div class="bg-white px-2 sm:px-3 py-2 text-xs text-gray-700 border-b border-gray-200 text-right">{{ row.amount | currency }}</div>
          }

          <!-- Empty state -->
          @if (rows.length === 0) {
            <div class="px-2 sm:px-3 py-8 text-center text-sm text-gray-500" style="grid-column: 1 / -1;">No data available</div>
          }
        </div>
      </div>
    </div>
  `,
})
export class GridComponent {
  @Input() rows: GridRow[] = [];
}
