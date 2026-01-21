import { ColumnSchema } from '../Table.types';
import { Sort } from '../../../../core/js/data-source/data-source.types';
import { SortTypes } from '../../../../core/js/data-source/sort/sort.types';

export interface DDSTableDataSourceContextProps {
    columnFilter: Map<ColumnSchema["id"], string | number>;
    isLoadingData: boolean;
    setColumnFilter: (columnId: ColumnSchema["id"], string: string) => void;
    setColumnSort: (columnId: ColumnSchema["id"], sortBy: SortTypes | undefined) => void;
    setSearch: (value: string) => void;
    sortedColumn?: Sort;
}
export declare const DDSTableDataSourceContext: import('react').Context<DDSTableDataSourceContextProps | null>;
export declare const useTableDataSourceContext: () => DDSTableDataSourceContextProps;
