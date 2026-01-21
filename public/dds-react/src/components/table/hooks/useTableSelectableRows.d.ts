import { DDSTableProps } from '../Table.types';

export interface UseTableSelectableRowsProps {
    dataSourceData: DDSTableProps["data"];
    defaultSelectedRows: DDSTableProps["defaultSelectedRows"];
    onSelectedRowsChange: DDSTableProps["onSelectedRowsChange"];
    selectableRows: DDSTableProps["selectableRows"];
    selectedRows: DDSTableProps["selectedRows"];
}
export declare const useTableSelectableRows: (props: UseTableSelectableRowsProps) => {
    clearSelectedRows: () => void;
    isFullyChecked: boolean;
    isIndeterminate: boolean;
    handleOnSelectAll: () => void;
    handleOnSelectedRowsChange: (rowId: string, checked: boolean) => void;
    selectableRows: boolean | undefined;
    selectedRows: string[];
};
