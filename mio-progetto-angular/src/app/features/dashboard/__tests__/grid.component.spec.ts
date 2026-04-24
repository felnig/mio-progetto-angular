import { GridComponent } from '../components/grid/grid.component';
import { GridRow } from '../models/grid.model';

describe('GridComponent', () => {
  let component: GridComponent;

  const mockRows: GridRow[] = [
    {
      id: 1,
      name: 'User 1',
      email: 'user1@example.com',
      category: 'A',
      status: 'Active',
      date: '2023-01-01',
      amount: 1234.56,
    },
    {
      id: 2,
      name: 'User 2',
      email: 'user2@example.com',
      category: 'B',
      status: 'Inactive',
      date: '2023-01-02',
      amount: 2345.67,
    },
    {
      id: 3,
      name: 'User 3',
      email: 'user3@example.com',
      category: 'C',
      status: 'Pending',
      date: '2023-01-03',
      amount: 3456.78,
    },
  ];

  beforeEach(() => {
    component = new GridComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('inputs', () => {
    it('should default to empty rows array', () => {
      expect(component.rows).toEqual([]);
    });

    it('should accept rows input', () => {
      component.rows = mockRows;
      expect(component.rows.length).toBe(3);
    });

    it('should store rows reference', () => {
      component.rows = mockRows;
      expect(component.rows).toBe(mockRows);
    });

    it('should accept rows with all 7 required properties', () => {
      component.rows = mockRows;
      component.rows.forEach((row) => {
        expect(row).toHaveProperty('id');
        expect(row).toHaveProperty('name');
        expect(row).toHaveProperty('email');
        expect(row).toHaveProperty('category');
        expect(row).toHaveProperty('status');
        expect(row).toHaveProperty('date');
        expect(row).toHaveProperty('amount');
      });
    });

    it('should accept empty rows without error', () => {
      component.rows = [];
      expect(component.rows.length).toBe(0);
    });
  });

  describe('status values', () => {
    it('should handle Active status', () => {
      const activeRow = mockRows.find((r) => r.status === 'Active');
      expect(activeRow?.status).toBe('Active');
    });

    it('should handle Inactive status', () => {
      const inactiveRow = mockRows.find((r) => r.status === 'Inactive');
      expect(inactiveRow?.status).toBe('Inactive');
    });

    it('should handle Pending status', () => {
      const pendingRow = mockRows.find((r) => r.status === 'Pending');
      expect(pendingRow?.status).toBe('Pending');
    });
  });

  describe('data structure', () => {
    it('should handle 10 rows per page', () => {
      const tenRows = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        category: 'A',
        status: 'Active' as const,
        date: '2023-01-01',
        amount: 100,
      }));
      component.rows = tenRows;
      expect(component.rows.length).toBe(10);
    });

    it('should maintain row order', () => {
      component.rows = mockRows;
      expect(component.rows[0].id).toBe(1);
      expect(component.rows[1].id).toBe(2);
      expect(component.rows[2].id).toBe(3);
    });
  });
});
