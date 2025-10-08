// Generic API Response
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

// Pagination Response
export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
}

// Error Response
export interface ApiError {
  success: false;
  message: string;
  data?: Record<string, string>; // Validation errors
  timestamp: string;
}

// Pagination Params
export interface PaginationParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'ASC' | 'DESC';
}

// Search Params
export interface SearchParams extends PaginationParams {
  keyword?: string;
}