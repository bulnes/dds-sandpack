import { Layout } from '../../../core/components/blockquote/blockquote.types';
import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSBlockquoteProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    alignment?: Layout;
    figcaption?: ReactNode;
}
export type DDSBlockquoteAPI = DDSDefaultAPI<HTMLDivElement>;
