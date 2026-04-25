import { Injectable } from '@angular/core';
import { PaginationState } from '../models/grid.model';

@Injectable({
  providedIn: 'root'
})
export class PaginationService {
  calculateOffset(page: number, pageSize: number): number {
    return (page - 1) * pageSize;
  }

  sliceData<T>(data: T[], page: number, pageSize: number): T[] {
    const offset = this.calculateOffset(page, pageSize);
    return data.slice(offset, offset + pageSize);
  }

  calculateTotalPages(totalItems: number, pageSize: number): number {
    return Math.ceil(totalItems / pageSize);
  }

  getPaginationState(currentPage: number, pageSize: number, totalItems: number): PaginationState {
    return {
      currentPage,
      pageSize,
      totalPages: this.calculateTotalPages(totalItems, pageSize),
      totalItems
    };
  }
}
