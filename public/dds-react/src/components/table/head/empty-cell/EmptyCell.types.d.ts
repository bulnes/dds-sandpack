import { HTMLAttributes } from 'react';

export interface DDSTableHeadEmptyCellProps extends HTMLAttributes<HTMLDivElement> {
    columnIndex: number;
    rowIndex: number;
    kind: "expandable" | "selectable";
}
