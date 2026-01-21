import { DDSTableProps } from '../../../Table.types';
import { HTMLAttributes } from 'react';

export interface DDSTableBodySelectableCellProps extends HTMLAttributes<HTMLDivElement> {
    columnIndex: number;
    localization: DDSTableProps["localization"];
    rowId?: string;
    rowIndex: number;
    selectable?: boolean;
}
