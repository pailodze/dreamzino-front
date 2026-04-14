interface IDataBase<T, E> {
  status: number;
  ok: boolean;
  data: T;
  message: string;
  errors: Record<string, string[]> | Record<string, string[]>[];
  error: string;
  rawMessage?: string;
  providerName?: string;
}

export interface IPaginatedData<T, E = null> extends IDataBase<T, E> {
  currentPage: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
}

export type IData<T, E = number> = IDataBase<T, E> | IPaginatedData<T, E>;
