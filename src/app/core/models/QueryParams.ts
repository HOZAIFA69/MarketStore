export interface QueryParams<T> {
  entityFilters: T;
  pageNumber: number;
  pageSize: number;
  SortOrder: string;
  SortField: string;

}
