import { DDSTableProps } from '../Table.types';

export interface DDSTableSelectableRowsContextProps {
    clearSelectedRows: () => void;
    isFullyChecked: boolean;
    isIndeterminate: boolean;
    handleOnSelectAll: () => void;
    handleOnSelectedRowsChange: (rowId: string, checked: boolean) => void;
    selectableRows: DDSTableProps["selectableRows"];
    selectedRows: string[];
}
export declare const DDSTableSelectableRowsContext: import('react').Context<DDSTableSelectableRowsContextProps | null>;
export declare const useTableSelectableRowsContext: () => DDSTableSelectableRowsContextProps;
