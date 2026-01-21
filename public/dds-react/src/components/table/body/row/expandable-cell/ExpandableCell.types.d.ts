import { DDSTableProps } from '../../../Table.types';

export interface DDSTableBodyExpandableCellProps extends React.HTMLAttributes<HTMLDivElement> {
    expandableContent: boolean;
    columnIndex: number;
    expanded: boolean;
    localization: DDSTableProps["localization"];
    rowIndex: number;
    toggleExpanded: () => void;
}
