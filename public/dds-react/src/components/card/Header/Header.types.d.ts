import { DDSIconProps } from '../../icon/Icon.types';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSCardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    icon?: DDSIconProps["name"] | DDSIconProps;
    iconPlacement?: "start" | "top";
}
