import { covers } from './Overlay.constants';
import { Overlay } from '../../../core/components/overlay/overlay.types';
import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSOverlayProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
    open?: boolean;
    kind?: Overlay;
    cover?: Cover;
    scrollable?: boolean;
}
export type DDSOverlayAPI = DDSDefaultAPI<HTMLDivElement>;
export type Cover = (typeof covers)[keyof typeof covers];
