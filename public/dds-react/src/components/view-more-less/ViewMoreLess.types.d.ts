import { Kind } from '../../../core/components/view-more-less/view-more-less.types';
import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes, ReactNode } from 'react';

interface Localization {
    srViewMore?: string;
    srViewLess?: string;
}
export interface DDSViewMoreLessProps extends HTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    isOpen: boolean;
    showIcon?: boolean;
    kind?: Kind;
    localization?: Localization;
}
export type DDSViewMoreLessAPI = DDSDefaultAPI<HTMLButtonElement>;
export {};
