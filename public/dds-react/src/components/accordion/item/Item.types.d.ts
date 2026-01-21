import { KeyboardFocusItemProps } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { ReactNode } from 'react';

export interface DDSAccordionItemProps extends React.HTMLAttributes<HTMLDivElement>, KeyboardFocusItemProps {
    children: ReactNode;
    label: string;
    inactive?: boolean;
    defaultExpanded?: boolean;
}
export declare const statuses: {
    readonly collapsing: "collapsing";
    readonly collapsed: "collapsed";
    readonly preCollapsing: "preCollapsing";
    readonly expanding: "expanding";
    readonly expanded: "expanded";
};
export type Status = (typeof statuses)[keyof typeof statuses];
