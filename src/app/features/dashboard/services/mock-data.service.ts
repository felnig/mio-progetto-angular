import { Injectable } from '@angular/core';
import { GridRow } from '../models/grid.model';

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  private readonly categories = ['A', 'B', 'C', 'D', 'E'];
  private readonly statuses: Array<'Active' | 'Inactive' | 'Pending'> = ['Active', 'Inactive', 'Pending'];

  /**
   * Generates exactly 100 rows of deterministic mock data
   * Uses index-based formula for deterministic generation (not random)
   */
  generateRows(count: number = 100): GridRow[] {
    const rows: GridRow[] = [];

    for (let i = 1; i <= count; i++) {
      const categoryIndex = (i - 1) % this.categories.length;
      const statusIndex = (i - 1) % this.statuses.length;
      const year = 2023 + Math.floor((i - 1) / 33);
      const month = ((i - 1) % 12) + 1;
      const day = ((i - 1) % 28) + 1;

      const row: GridRow = {
        id: i,
        name: `User ${i}`,
        email: `user${i}@example.com`,
        category: this.categories[categoryIndex],
        status: this.statuses[statusIndex],
        date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        amount: Math.round((i * 1234.56) % 10000 * 100) / 100,
      };

      rows.push(row);
    }

    return rows;
  }
}
