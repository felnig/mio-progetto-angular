import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/angular';
import { PageSizeSelectorComponent } from '../components/page-size-selector/page-size-selector.component';

describe('PageSizeSelectorComponent', () => {
  it('should display options 10, 20, 50', async () => {
    await render(PageSizeSelectorComponent);
    const select = screen.getByRole('combobox');
    expect(select.innerHTML).toContain('10');
    expect(select.innerHTML).toContain('20');
    expect(select.innerHTML).toContain('50');
  });

  it('should show current selection', async () => {
    await render(PageSizeSelectorComponent, { componentProperties: { pageSize: 20 } });
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('20');
  });

  it('should emit pageSizeChange on selection', async () => {
    const pageSizeChange = vi.fn();
    await render(PageSizeSelectorComponent, { componentProperties: { pageSizeChange: { emit: pageSizeChange } as any } });
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '50' } });
    expect(pageSizeChange).toHaveBeenCalledWith(50);
  });
});
