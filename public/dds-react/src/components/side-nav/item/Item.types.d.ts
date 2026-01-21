import { DDSIconProps } from 'src/components/icon/Icon.types';
import { PropsWithChildren } from 'react';

export interface DDSSideNavItemProps extends PropsWithChildren, React.AnchorHTMLAttributes<HTMLAnchorElement> {
    icon?: DDSIconProps["name"] | DDSIconProps;
}
