import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/angular';
import { PaginationControlsComponent } from '../components/pagination-controls/pagination-controls.component';

describe('PaginationControlsComponent', () => {
  it('should disable Previous button on page 1', async () => {
    await render(PaginationControlsComponent, { componentProperties: { currentPage: 1, totalPages: 10 } });
    const prevButton = screen.getByRole('button', { name: /previous/i }) as HTMLButtonElement;
    expect(prevButton.disabled).toBe(true);
  });

  it('should disable Next button on last page', async () => {
    await render(PaginationControlsComponent, { componentProperties: { currentPage: 10, totalPages: 10 } });
    const nextButton = screen.getByRole('button', { name: /next/i }) as HTMLButtonElement;
    expect(nextButton.disabled).toBe(true);
  });

  it('should display "Page X of Y" correctly', async () => {
    await render(PaginationControlsComponent, { componentProperties: { currentPage: 3, totalPages: 15 } });
    expect(screen.getByText(/Page 3 of 15/i)).toBeTruthy();
  });

  it('should emit pageChange events', async () => {
    const pageChange = vi.fn();
    await render(PaginationControlsComponent, { componentProperties: { currentPage: 2, totalPages: 10, pageChange: { emit: pageChange } as any } });
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]); // Previous
    expect(pageChange).toHaveBeenCalledWith(1);
    fireEvent.click(buttons[1]); // Next
    expect(pageChange).toHaveBeenCalledWith(3);
  });
});
