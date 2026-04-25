import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/angular';
import { GridComponent } from '../components/grid/grid.component';

describe('GridComponent', () => {
  const mockData = [
    { id: 1, name: 'Test', status: 'Active', type: 'A', created: '2023-01-01', updated: '2023-01-02', details: '...' }
  ];

  it('should display 7 column headers', async () => {
    await render(GridComponent, { componentProperties: { data: mockData } });
    const headers = screen.getAllByRole('columnheader');
    expect(headers.length).toBe(7);
  });

  it('should have 7 cells in each row', async () => {
    await render(GridComponent, { componentProperties: { data: mockData } });
    const cells = screen.getAllByRole('cell');
    expect(cells.length % 7).toBe(0);
  });

  it('should have column names matching expected', async () => {
    await render(GridComponent, { componentProperties: { data: mockData } });
    const expectedHeaders = ['ID', 'Name', 'Status', 'Type', 'Created', 'Updated', 'Details'];
    expectedHeaders.forEach(text => {
      expect(screen.getByText(text)).toBeTruthy();
    });
  });

  it('should render without errors', async () => {
    const { container } = await render(GridComponent, { componentProperties: { data: mockData } });
    expect(container).toBeTruthy();
  });
});
