import { Localization } from '../../../core/components/accordion/accordion.types';
import { ReactNode } from 'react';

export interface DDSAccordionProps extends React.HTMLAttributes<HTMLDivElement> {
    animation?: boolean;
    children: ReactNode;
    defaultExpandedItems?: string[];
    expandedItems?: string[];
    independent?: boolean;
    localization?: Localization;
    onExpandedItemsChange?: (expandedItems: string[]) => void;
    showControls?: boolean;
}
export interface DDSAccordionAPI {
    collapseAll: () => void;
    expandAll: () => void;
    toggleItem: (id: string) => void;
}
