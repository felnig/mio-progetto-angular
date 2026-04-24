import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridRow } from '../../models/grid.model';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="border border-gray-200 rounded-lg overflow-hidden">
      <!-- Grid container with vertical scroll -->
      <div class="overflow-y-auto overflow-x-hidden" style="max-height: 500px;">
        <!-- Grid with 7 columns -->
        <div class="grid grid-cols-7 gap-px bg-gray-100">
          <!-- Header row -->
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">ID</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">Name</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">Email</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">Category</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">Status</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1 border-r border-gray-200">Date</div>
          <div class="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-900 col-span-1">Amount</div>

          <!-- Data rows -->
          @for (row of rows; track row.id) {
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-r border-b border-gray-200">{{ row.id }}</div>
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-r border-b border-gray-200">{{ row.name }}</div>
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-r border-b border-gray-200 truncate">{{ row.email }}</div>
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-r border-b border-gray-200">{{ row.category }}</div>
            <div class="bg-white px-3 py-2 text-xs col-span-1 border-r border-b border-gray-200">
              <span
                [class]="'inline-flex px-2 py-1 rounded-full text-xs font-semibold ' +
                  (row.status === 'Active' ? 'bg-green-100 text-green-800' :
                   row.status === 'Inactive' ? 'bg-gray-100 text-gray-800' :
                   'bg-yellow-100 text-yellow-800')">
                {{ row.status }}
              </span>
            </div>
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-r border-b border-gray-200">{{ row.date }}</div>
            <div class="bg-white px-3 py-2 text-xs text-gray-700 col-span-1 border-b border-gray-200 text-right">{{ row.amount | currency }}</div>
          }

          <!-- Empty state -->
          @if (rows.length === 0) {
            <div class="col-span-7 px-3 py-8 text-center text-sm text-gray-500">No data available</div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class GridComponent {
  @Input() rows: GridRow[] = [];
}
