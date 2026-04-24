/**
 * Domain models for dashboard grid feature
 */

/**
 * Represents a single row of data in the grid
 */
export interface GridRow {
  id: number;
  name: string;
  email: string;
  category: string;
  status: 'Active' | 'Inactive' | 'Pending';
  date: string;
  amount: number;
}

/**
 * Represents the complete grid data set
 */
export interface GridData {
  rows: GridRow[];
  totalRows: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Represents pagination state for the grid
 */
export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  offset: number;
}
