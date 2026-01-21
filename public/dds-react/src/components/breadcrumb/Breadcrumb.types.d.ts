import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { Localization } from '../../../core/components/breadcrumb/breadcrumb.types';

export interface HomeItem extends React.HTMLAttributes<HTMLAnchorElement> {
    href?: string;
    icon?: DDSIconProps["name"] | DDSIconProps;
    iconSrLabel?: string;
}
export interface Item extends React.HTMLAttributes<HTMLAnchorElement> {
    href?: string;
    children: string;
}
export interface CurrentItem extends React.LiHTMLAttributes<HTMLLIElement> {
    children: string;
}
export type Items = [HomeItem, ...Item[], CurrentItem];
export interface DDSBreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
    items: Items;
    localization?: Localization;
}
export type DDSBreadcrumbAPI = DDSDefaultAPI<HTMLElement>;
