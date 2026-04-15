export interface IDataBase<T> {
  status: number;
  ok: boolean;
  data: T | null;
  message: string;
  errors: Record<string, string[]> | Record<string, string[]>[];
  error: string;
  rawMessage?: string;
  providerName?: string;
}

export interface IPaginatedData<T> extends IDataBase<T> {
  currentPage?: number;
  totalPages?: number;
  totalElements?: number;
  hasNext?: boolean;
}

export type IData<T> = IDataBase<T> | IPaginatedData<T>;
