export interface useTableParams<T> {
  dataSource: T;
  viewHandler?: (...args: unknown[]) => void;
  deleteHandler?: (...args: unknown[]) => void;
  editHandler?: (...args: unknown[]) => void;
  bulkActionHandler?: (...args: unknown[]) => void;
}
