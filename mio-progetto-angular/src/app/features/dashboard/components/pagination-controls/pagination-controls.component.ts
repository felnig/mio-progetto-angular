import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination-controls',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center justify-between">
      <button
        (click)="previousPage.emit()"
        [disabled]="isFirstPage"
        [class]="'px-4 py-2 rounded-lg text-sm font-medium ' +
          (isFirstPage
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50')">
        ← Previous
      </button>

      <span class="text-sm text-gray-600">
        Page <span class="font-semibold">{{ currentPage }}</span> of
        <span class="font-semibold">{{ totalPages }}</span>
      </span>

      <button
        (click)="nextPage.emit()"
        [disabled]="isLastPage"
        [class]="'px-4 py-2 rounded-lg text-sm font-medium ' +
          (isLastPage
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50')">
        Next →
      </button>
    </div>
  `,
  styles: [],
})
export class PaginationControlsComponent {
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() isFirstPage: boolean = false;
  @Input() isLastPage: boolean = false;

  @Output() previousPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();
}
