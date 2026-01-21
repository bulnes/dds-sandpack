import { Kind } from '../../../core/components/list/list.types';
import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSListProps extends HTMLAttributes<HTMLOListElement | HTMLUListElement> {
    children?: ReactNode;
    kind?: Kind;
}
export type DDSListAPI = DDSDefaultAPI<HTMLOListElement | HTMLUListElement>;
