import { DDSDefaultAPI } from '../../types/api';
import { ReactElement, ReactNode } from 'react';
import { DDSTooltipTitleProps } from './title/Title.types';
import { Placement } from '../../../core/js/placement/placement.types';

export interface DDSTooltipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    children: ReactNode;
    placement?: Placement;
    title?: DDSTooltipTitleProps["children"] | DDSTooltipTitleProps;
    trigger: ReactElement;
    unmountOnClose?: boolean;
}
export type DDSTooltipAPI = DDSDefaultAPI<HTMLDivElement>;
