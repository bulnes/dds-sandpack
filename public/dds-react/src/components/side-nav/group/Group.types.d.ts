import { DDSIconProps } from 'src/components/icon/Icon.types';
import { ButtonHTMLAttributes, PropsWithChildren } from 'react';

export interface DDSSideNavGroupProps extends PropsWithChildren, ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: DDSIconProps["name"] | DDSIconProps;
    label: JSX.Element | string;
}
