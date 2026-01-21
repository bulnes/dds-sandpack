import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { Alignment, Color, Kind, Localization } from '../../../core/components/message-bar/message-bar.types';
import { HTMLAttributes, MouseEvent, ReactNode } from 'react';

export interface DDSMessageBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    alignment?: Alignment;
    children?: ReactNode;
    color?: Color;
    dismissible?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
    kind?: Kind;
    localization?: Localization;
    onDismissClick?: (e: MouseEvent<HTMLButtonElement>) => void;
    onDismissTimerEnd?: () => void;
    timer?: number;
    timerPaused?: boolean;
    title?: ReactNode;
}
export type DDSMessageBarAPI = DDSDefaultAPI<HTMLDivElement>;
