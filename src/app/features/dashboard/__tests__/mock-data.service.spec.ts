import { TestBed } from '@angular/core/testing';
import { MockDataService } from '../services/mock-data.service';
import { GridRow } from '../models/grid.model';

describe('MockDataService', () => {
  let service: MockDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('generateRows', () => {
    it('should generate exactly 100 rows by default', () => {
      const rows = service.generateRows();
      expect(rows.length).toBe(100);
    });

    it('should generate the specified count of rows', () => {
      const rows = service.generateRows(50);
      expect(rows.length).toBe(50);
    });

    it('should assign unique IDs from 1 to count', () => {
      const rows = service.generateRows(100);
      const ids = rows.map((r) => r.id);

      expect(ids).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
    });

    it('should have all required properties in each row', () => {
      const rows = service.generateRows(10);

      rows.forEach((row) => {
        expect(row).toHaveProperty('id');
        expect(row).toHaveProperty('name');
        expect(row).toHaveProperty('email');
        expect(row).toHaveProperty('category');
        expect(row).toHaveProperty('status');
        expect(row).toHaveProperty('date');
        expect(row).toHaveProperty('amount');
      });
    });

    it('should use valid category values', () => {
      const rows = service.generateRows(100);
      const validCategories = ['A', 'B', 'C', 'D', 'E'];

      rows.forEach((row) => {
        expect(validCategories).toContain(row.category);
      });
    });

    it('should use valid status values', () => {
      const rows = service.generateRows(100);
      const validStatuses = ['Active', 'Inactive', 'Pending'];

      rows.forEach((row) => {
        expect(validStatuses).toContain(row.status);
      });
    });

    it('should generate deterministic data (same output on repeated calls)', () => {
      const rows1 = service.generateRows(100);
      const rows2 = service.generateRows(100);

      expect(rows1).toEqual(rows2);
    });

    it('should have valid email format', () => {
      const rows = service.generateRows(100);
      const emailRegex = /^user\d+@example\.com$/;

      rows.forEach((row) => {
        expect(row.email).toMatch(emailRegex);
      });
    });

    it('should generate valid date strings', () => {
      const rows = service.generateRows(100);
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

      rows.forEach((row) => {
        expect(row.date).toMatch(dateRegex);
      });
    });

    it('should generate numeric amount values', () => {
      const rows = service.generateRows(100);

      rows.forEach((row) => {
        expect(typeof row.amount).toBe('number');
        expect(row.amount).toBeGreaterThanOrEqual(0);
      });
    });

    it('should have proper name format', () => {
      const rows = service.generateRows(100);
      const nameRegex = /^User \d+$/;

      rows.forEach((row) => {
        expect(row.name).toMatch(nameRegex);
      });
    });
  });
});
