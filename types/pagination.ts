export interface IPagination<T> {
    currentPage: number;
    totalPages: number;
    totalElements: number;
    data: T
}