import { DDSDrawerTitleProps } from './title/Title.types';
import { DDSDefaultAPI } from '../../types/api';
import { ReactNode } from 'react';
import { Size, Localization } from '../../../core/components/drawer/drawer.types';

export interface DDSDrawerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    children?: ReactNode;
    footer?: ReactNode;
    localization?: Localization;
    onClose: () => void;
    open: boolean;
    size?: Size;
    width?: string;
    title?: DDSDrawerTitleProps["children"] | DDSDrawerTitleProps;
    unmountOnClose?: boolean;
}
export type DDSDrawerAPI = DDSDefaultAPI<HTMLDivElement>;
