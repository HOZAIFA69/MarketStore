export interface QueryResult<T> {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  items: T[];
  errorMessage: string
}
