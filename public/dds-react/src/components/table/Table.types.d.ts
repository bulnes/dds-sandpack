import { DDSDefaultAPI } from '../../types/api';
import { ColumnSortCallback, Density, Kind, PinParams as ColumnPinParams, Role } from '../../../core/components/table/table.types';
import { Column as DataSourceColumn, FetchDataState } from '../../../core/js/data-source/data-source.types';
import { SortTypes } from '../../../core/js/data-source/sort/sort.types';
import { ReactNode } from 'react';

export interface DDSTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
    bulkActions?: ReactNode;
    columnFilter?: boolean;
    columns: Columns;
    data?: Data;
    dataSource?: {
        fetchData: (state: FetchDataState) => Promise<{
            data: Data;
            totalItems: number;
        }>;
    };
    defaultSelectedRows?: string[];
    density?: Density;
    expandableRows?: boolean;
    kind?: Kind;
    localization?: Localization;
    noRowsRender?: (params: NoRowsRenderParams) => ReactNode;
    pagination?: Pagination;
    pinnable?: boolean;
    role?: Role;
    search?: boolean;
    searchParams?: SearchParams;
    selectableRows?: boolean;
    selectedRows?: string[];
    onSelectedRowsChange?: (selectedRows: string[]) => void;
    onBulkActionsWidthChange?: (width: number) => void;
    stickyHeader?: boolean;
}
export type Data = DataRow[];
export interface DataRow extends React.HTMLAttributes<HTMLDivElement> {
    columns: DataCell[];
    expandableContent?: (row: DataRow) => ReactNode;
    id?: string;
    selectable?: boolean;
}
export interface DataCell extends React.HTMLAttributes<HTMLDivElement> {
    value: string | number | null;
}
export type Columns = Column[];
export interface Column extends Omit<React.HTMLAttributes<HTMLDivElement>, "id"> {
    filter?: boolean;
    filterParams?: ColumnFilterParams;
    fit?: boolean;
    id?: string | number;
    maxWidth?: number;
    minWidth?: number;
    pinParams?: ColumnPinParams;
    render?: (params: ColumnRenderParams) => ReactNode;
    value: string | number | null;
    width?: number;
    sortBy?: SortTypes;
    sortCallback?: ColumnSortCallback;
}
export interface ColumnFilterParams {
    value: string;
}
export interface ColumnRenderParams {
    cell: DataCell;
    row: DataRow;
}
export interface Localization {
    ariaRows?: string;
    noRowsDescription?: string;
    noRowsTitle?: string;
    columnFilterAriaLabel?: string;
    columnFilterClearAriaLabel?: string;
    /** @deprecated see https://confluence.dell.com/display/DDSYS/%5BARD%5D+Table+-+column+filter */
    columnFilterClearButtonAvailable?: string;
    /** @deprecated see https://confluence.dell.com/display/DDSYS/%5BARD%5D+Table+-+column+filter */
    columnFilterClearButtonHidden?: string;
    pinColumn?: string;
    unpinColumn?: string;
    /** @deprecated see https://confluence.dell.com/display/DDSYS/%5BARD%5D+Table+-+Sort */
    srSortChange?: string;
    sortLabelUnsorted?: string;
    sortLabelAscending?: string;
    sortLabelDescending?: string;
    searchPlaceholder?: string;
    srSearchClearButtonAvailable?: string;
    srSearchClearButtonHidden?: string;
    srSearchClearButtonLabel?: string;
    selectedRowsTagLabel?: string;
    srSelectedRowsTagDismissLabel?: string;
    srSelectAllLabel?: string;
    srSelectableCheckboxSelectLabel?: string;
    /** @deprecated now use just selectAllLabel instead */
    srDeselectAllLabel?: string;
    /** @deprecated now use just srSelectableCheckboxSelectLabel instead */
    srSelectableCheckboxDeselectLabel?: string;
    srExpandRow?: string;
    srCollapseRow?: string;
    srLoadingLabel?: string;
}
export interface NoRowsRenderParams {
    title: Localization["noRowsTitle"];
    description: Localization["noRowsDescription"];
}
/**
 * We are not reusing pagination object from core because the keys are different, similar to angular repo.
 */
export interface Pagination {
    currentPage: number;
    pageSize: number;
    onTotalItemsChange?: (totalItems: number) => void;
}
/**
 * ColumnsSchema and ColumnSchema are the internal column interface used in table
 */
export type ColumnsSchema = ColumnSchema[];
export interface ColumnSchema extends Omit<Column, "id"> {
    id: DataSourceColumn["id"];
    index: number;
}
export interface SearchParams {
    value: string;
}
export interface DDSTableAPI extends DDSDefaultAPI<HTMLDivElement> {
    refresh: () => void;
}
