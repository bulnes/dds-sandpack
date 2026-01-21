import { DDSDefaultAPI } from '../../types/api';
import { Localization, Size } from '../../../core/components/popover/popover.types';
import { ReactElement, ReactNode } from 'react';
import { DDSPopoverTitleProps } from './title/Title.types';
import { Placement } from '../../../core/js/placement/placement.types';

export interface DDSPopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    children: ReactNode;
    closeOnScroll?: boolean;
    localization?: Localization;
    placement?: Placement;
    size?: Size;
    title?: DDSPopoverTitleProps["children"] | DDSPopoverTitleProps;
    trigger: ReactElement;
    unmountOnClose?: boolean;
}
export type DDSPopoverAPI = DDSDefaultAPI<HTMLDivElement>;
