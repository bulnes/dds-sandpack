import { elements } from './Tag.constants';
import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { Color, Size } from '../../../core/components/tag/tag';
import { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

export type AnchorAndButtonMixedAttributes = ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>;
export interface DDSTagProps extends AnchorAndButtonMixedAttributes {
    color?: Color;
    dismissible?: boolean;
    inactive?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
    localization?: Localization;
    size?: Size;
    onDismissClick?: (e: MouseEvent<HTMLButtonElement>) => void;
    element?: Element;
    children?: ReactNode;
}
export interface Localization {
    srDismiss?: string;
}
export type Element = (typeof elements)[keyof typeof elements];
export interface DDSTagAPI extends DDSDefaultAPI<HTMLButtonElement | HTMLAnchorElement> {
    wrapper: HTMLDivElement | null;
}
