import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { Color, Emphasis, Size } from '../../../core/components/badge/badge.types';
import { PropsWithChildren } from 'react';

export interface DDSBadgeProps extends PropsWithChildren, React.HTMLAttributes<HTMLSpanElement> {
    color?: Color;
    emphasis?: Emphasis;
    icon?: DDSIconProps["name"] | DDSIconProps;
    size?: Size;
}
export type DDSBadgeAPI = DDSDefaultAPI<HTMLSpanElement>;
