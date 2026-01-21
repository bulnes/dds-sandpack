import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSIconProps } from '../icon/Icon.types.ts';
import { PropsWithChildren } from 'react';
import { IconPlacement, Kind } from '../../../core/components/link/link.types.ts';

export interface DDSLinkProps extends PropsWithChildren, React.AnchorHTMLAttributes<HTMLAnchorElement> {
    kind?: Kind;
    icon?: DDSIconProps["name"] | DDSIconProps;
    iconPlacement?: IconPlacement;
}
export interface DDSLinkAPI extends DDSDefaultAPI<HTMLAnchorElement> {
    anchor: HTMLAnchorElement | null;
}
