import { DDSTableProps } from '../../../Table.types';
import { HTMLAttributes } from 'react';

export interface DDSTableHeadSelectableCellProps extends HTMLAttributes<HTMLDivElement> {
    columnIndex: number;
    localization: DDSTableProps["localization"];
}
