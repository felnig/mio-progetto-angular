export interface GridRow {
  id: number;
  name: string;
  email: string;
  category: string;
  status: string;
  date: string;
  amount: number;
}

export interface GridData {
  rows: GridRow[];
  total: number;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}
