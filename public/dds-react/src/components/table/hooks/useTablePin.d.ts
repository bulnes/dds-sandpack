import { DDSTableDataSourceContextProps } from '../context/table.data-source';
import { ColumnsSchema, Data, DDSTableProps } from '../Table.types';
import { RefObject } from 'react';

export interface UseTablePin {
    columnsSchema: ColumnsSchema;
    dataSourceData: Data;
    expandableRows: DDSTableProps["expandableRows"];
    isLoadingData: DDSTableDataSourceContextProps["isLoadingData"];
    pinnable: Required<DDSTableProps["pinnable"]>;
    selectableRows: DDSTableProps["selectableRows"];
    tableRef: RefObject<HTMLDivElement>;
}
export interface PinStatePosition {
    [key: number]: number;
}
export declare const useTablePin: (props: UseTablePin) => {
    isColumnPinnable: (index: number) => boolean;
    isColumnPinnedAnchor: (index: number) => boolean;
    isColumnPinnedEnd: (index: number) => boolean;
    isColumnPinnedStart: (index: number) => boolean;
    pinState: import('../../../../core/components/table/table.types').PinState;
    pinStatePosition: PinStatePosition;
    togglePin: (index: number) => void;
};
