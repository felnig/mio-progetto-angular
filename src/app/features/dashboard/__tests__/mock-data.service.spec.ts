import { describe, it, expect } from 'vitest';
import { MockDataService } from '../services/mock-data.service';

describe('MockDataService', () => {
  const service = new MockDataService();

  it('should generate exactly 100 rows', () => {
    const data = service.getData();
    expect(data.length).toBe(100);
  });

  it('should have all 7 properties in each row', () => {
    const data = service.getData();
    const keys = ['id', 'name', 'status', 'type', 'created', 'updated', 'details'];
    data.forEach(row => {
      keys.forEach(key => expect(row).toHaveProperty(key));
    });
  });

  it('should have unique IDs from 1 to 100', () => {
    const data = service.getData();
    const ids = data.map(r => r.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(100);
    expect(Math.min(...ids)).toBe(1);
    expect(Math.max(...ids)).toBe(100);
  });

  it('should be deterministic (same output repeated)', () => {
    const data1 = service.getData();
    const data2 = service.getData();
    expect(data1).toEqual(data2);
  });

  it('should comply with GridRow interface', () => {
    const data = service.getData();
    data.forEach(row => {
      expect(typeof row.id).toBe('number');
      expect(typeof row.name).toBe('string');
      expect(typeof row.status).toBe('string');
    });
  });
});
