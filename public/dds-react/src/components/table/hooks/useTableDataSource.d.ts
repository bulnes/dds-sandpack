import { ColumnSchema, ColumnsSchema, DDSTableProps, Data } from '../Table.types';
import { Sort } from '../../../../core/js/data-source/data-source.types';
import { RefObject } from 'react';
import { SortTypes } from '../../../../core/js/data-source/sort/sort.types';

interface UseTableDataSourceProps {
    columnFilter: DDSTableProps["columnFilter"];
    columnsSchema: ColumnsSchema;
    data: DDSTableProps["data"];
    dataSource: DDSTableProps["dataSource"];
    pagination: DDSTableProps["pagination"];
    tableRef: RefObject<HTMLDivElement>;
}
export declare const useTableDataSource: (props: UseTableDataSourceProps) => {
    columnFilter: Map<string | number, string | number>;
    dataSourceData: Data;
    isLoadingData: boolean;
    sortedColumn: Sort | undefined;
    setColumnFilter: (columnId: ColumnSchema["id"], value: string | number) => void;
    setColumnSort: (columnId: ColumnSchema["id"], sortBy: SortTypes | undefined) => void;
    setSearch: (value: string) => void;
    refresh: () => void;
};
export {};
