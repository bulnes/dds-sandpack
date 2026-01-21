import { DDSDefaultAPI } from '../../types/api';
import { Kind, Layout } from '../../../core/components/divider/divider.types';
import { ReactNode } from 'react';

export interface DDSDividerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    children?: ReactNode;
    kind?: Kind;
    layout?: Layout;
    vertical?: boolean;
}
export type DDSDividerAPI = DDSDefaultAPI<HTMLHRElement | HTMLDivElement>;
