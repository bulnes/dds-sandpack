import { DDSTableProps } from '../Table.types';
import { KeyboardEvent, MutableRefObject } from 'react';

export interface DDSTableFocusManagementContextProps {
    bodyRowIndexBuffer: number;
    columnIndexBuffer: number;
    focusedCell: string;
    gridMap: MutableRefObject<Map<string, HTMLElement>>;
    handleClick: (keyboardFocusId: string) => void;
    handleKeyDown: ({ e, keyboardFocusId, rowIndex, columnIndex, }: {
        e: KeyboardEvent;
        keyboardFocusId: string;
        rowIndex: number;
        columnIndex: number;
    }) => void;
    role: DDSTableProps["role"];
    subscribe: ({ id, node }: {
        id: any;
        node: any;
    }) => void;
}
export declare const DDSTableFocusManagementContext: import('react').Context<DDSTableFocusManagementContextProps | null>;
export declare const useTableFocusManagementContext: () => DDSTableFocusManagementContextProps;
