import { DDSDefaultAPI } from '../../types/api';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSCardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    media?: ReactNode;
}
export type DDSCardAPI = DDSDefaultAPI<HTMLDivElement>;
