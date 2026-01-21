import { DDSDefaultAPI } from '../../types/api';
import { Localization } from '../../../core/components/pagination/pagination';

export interface DDSPaginationProps extends React.HTMLAttributes<HTMLDivElement> {
    currentPage?: number;
    defaultCurrentPage?: number;
    defaultPageSize?: number;
    localization?: Localization;
    onPageChange?: (currentPage: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    pageSize?: number;
    pageSizeOptions?: number[];
    totalItems: number;
}
export interface DDSPaginationAPI extends DDSDefaultAPI<HTMLDivElement> {
    pagination: HTMLDivElement | null;
    currentPage: number;
    pageSize: number;
}
