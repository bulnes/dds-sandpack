import { ColumnSchema, DDSTableProps } from '../Table.types';

interface UseTableProps {
    columns: DDSTableProps["columns"];
}
export declare const useTable: (props: UseTableProps) => {
    columnsSchema: ColumnSchema[];
};
export {};
