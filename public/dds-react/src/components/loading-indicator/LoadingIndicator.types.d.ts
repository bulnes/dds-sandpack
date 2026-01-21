import { placementValues } from './LoadingIndicator.constants';
import { DDSDefaultAPI } from '../../types/api';
import { HTMLAttributes, PropsWithChildren } from 'react';
import { Localization, Size } from '../../../core/components/loading-indicator/loading-indicator.types';
import { Overlay as OverlayKind } from '../../../core/components/overlay/overlay.types';

type Placement = (typeof placementValues)[keyof typeof placementValues];
export interface DDSLoadingIndicatorProps extends PropsWithChildren, HTMLAttributes<HTMLDivElement> {
    completedTimeout?: number;
    localization?: Localization;
    open?: boolean;
    overlay?: boolean;
    overlayKind?: OverlayKind;
    placement?: Placement;
    size?: Size;
}
export interface DDSLoadingIndicatorAPI extends DDSDefaultAPI<HTMLDivElement> {
    overlay: HTMLDivElement | null;
}
export {};
