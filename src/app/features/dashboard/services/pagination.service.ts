import { Injectable } from '@angular/core';
import { GridRow, PaginationState } from '../models/grid.model';

@Injectable({
  providedIn: 'root',
})
export class PaginationService {
  /**
   * Calculate the offset (starting index) for a given page
   * Page numbering starts at 1
   */
  calculateOffset(page: number, pageSize: number): number {
    const validPage = Math.max(1, page);
    return (validPage - 1) * pageSize;
  }

  /**
   * Slice data for the given page
   * Returns the correct subset of rows for the requested page
   */
  sliceData(data: GridRow[], page: number, pageSize: number): GridRow[] {
    const offset = this.calculateOffset(page, pageSize);
    return data.slice(offset, offset + pageSize);
  }

  /**
   * Get pagination state for the given page
   * Includes computed flags for first/last page detection
   */
  getPaginationState(page: number, totalRows: number, pageSize: number): PaginationState {
    const totalPages = Math.ceil(totalRows / pageSize);
    const validPage = Math.max(1, Math.min(page, totalPages));
    const offset = this.calculateOffset(validPage, pageSize);

    return {
      currentPage: validPage,
      pageSize,
      totalPages,
      isFirstPage: validPage === 1,
      isLastPage: validPage === totalPages,
      offset,
    };
  }
}
