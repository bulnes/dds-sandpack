import { DDSTableProps, Data } from '../Table.types';

export interface UseTableFocusManagementProps {
    columnFilter: DDSTableProps["columnFilter"];
    dataSourceData: Data;
    expandableRows: DDSTableProps["expandableRows"];
    selectableRows: DDSTableProps["selectableRows"];
}
export declare const useTableFocusManagement: (props: UseTableFocusManagementProps) => {
    bodyRowIndexBuffer: number;
    columnIndexBuffer: number;
    focusedCell: string;
    gridMap: import('react').MutableRefObject<Map<string, HTMLElement>>;
    handleClick: (keyboardFocusId: string) => void;
    handleKeyDown: ({ e, keyboardFocusId, rowIndex, columnIndex, }: {
        e: import('react').KeyboardEvent;
        keyboardFocusId: string;
        rowIndex: number;
        columnIndex: number;
    }) => void;
    subscribe: ({ id, node }: {
        id: any;
        node: any;
    }) => void;
};
