import { DDSTableDataSourceContextProps } from '../context/table.data-source';
import { ColumnsSchema, Data } from '../Table.types';
import { RefObject } from 'react';

export interface UseTableColumnsWidth {
    columnsSchema: ColumnsSchema;
    dataSourceData: Data;
    isLoadingData: DDSTableDataSourceContextProps["isLoadingData"];
    tableRef: RefObject<HTMLDivElement>;
}
export type FitColumnsState = {
    [key: string]: number;
};
export declare const useTableColumnsWidth: (props: UseTableColumnsWidth) => {
    fitColumnsState: FitColumnsState;
    hasFitColumns: boolean;
    isFitColumnsApplied: boolean;
    shouldUpdateFit: boolean;
};
