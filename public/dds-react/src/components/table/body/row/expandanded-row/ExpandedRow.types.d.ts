import { ReactNode } from 'react';

export interface DDSTableBodyExpandedRowProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    rowIndex: number;
}
