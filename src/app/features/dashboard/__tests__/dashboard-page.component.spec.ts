import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/angular';
import { DashboardPageComponent } from '../dashboard-page.component';

describe('DashboardPageComponent', () => {
  it('should render without errors', async () => {
    const { container } = await render(DashboardPageComponent);
    expect(container).toBeTruthy();
  });

  it('should have 2 sections visible (intro + grid)', async () => {
    await render(DashboardPageComponent);
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    expect(screen.getByRole('table')).toBeTruthy();
  });

  it('should initialize signals with default values (currentPage=1, pageSize=10)', async () => {
    const { fixture } = await render(DashboardPageComponent);
    const component = fixture.componentInstance;
    expect(component.currentPage()).toBe(1);
    expect(component.pageSize()).toBe(10);
  });

  it('should use Tailwind classes for layout', async () => {
    const { container } = await render(DashboardPageComponent);
    expect(container.querySelector('.container')).toBeTruthy();
    expect(container.querySelector('.mx-auto')).toBeTruthy();
  });
});
