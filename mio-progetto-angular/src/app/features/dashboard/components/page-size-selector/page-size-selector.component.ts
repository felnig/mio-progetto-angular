import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-page-size-selector',
  standalone: true,
  template: `
    <div class="flex items-center gap-2">
      <label for="page-size" class="text-sm font-medium text-gray-700">Rows per page:</label>
      <select
        id="page-size"
        [value]="currentPageSize"
        (change)="onPageSizeChange($event)"
        class="px-3 py-2 border border-gray-300 rounded hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
      >
        @for (size of availablePageSizes; track size) {
          <option [value]="size">{{ size }}</option>
        }
      </select>
    </div>
  `,
})
export class PageSizeSelectorComponent {
  @Input() currentPageSize: number = 10;
  @Output() pageSizeChange = new EventEmitter<number>();

  availablePageSizes = [10, 20, 50];

  onPageSizeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const newSize = parseInt(target.value, 10);
    this.pageSizeChange.emit(newSize);
  }
}
