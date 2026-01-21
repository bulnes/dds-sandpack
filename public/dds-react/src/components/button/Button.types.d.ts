import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { PropsWithChildren } from 'react';
import { Color, IconPlacement, Kind, Size } from '../../../core/components/button/button.types';

export interface DDSButtonProps extends PropsWithChildren, React.ButtonHTMLAttributes<HTMLButtonElement> {
    block?: boolean;
    color?: Color;
    icon?: DDSIconProps["name"] | DDSIconProps;
    iconOnly?: boolean;
    iconPlacement?: IconPlacement;
    inactive?: boolean;
    kind?: Kind;
    size?: Size;
}
export interface DDSButtonAPI extends DDSDefaultAPI<HTMLButtonElement> {
    button: HTMLButtonElement | null;
}
