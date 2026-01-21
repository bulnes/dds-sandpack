import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes, ReactNode } from 'react';

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
    children?: ReactNode;
}
export interface DDSListItemAPI extends DDSDefaultAPI<HTMLLIElement> {
    default: HTMLLIElement | null;
}
