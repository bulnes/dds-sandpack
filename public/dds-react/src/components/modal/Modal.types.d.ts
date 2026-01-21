import { DDSModalTitleProps } from './title/Title.types';
import { DDSDefaultAPI } from '../../types/api';
import { ReactNode } from 'react';
import { Size } from '../../../core/components/modal/modal.types';

export interface DDSModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    children: ReactNode;
    footer?: ReactNode;
    localization?: {
        srCloseLabel: string;
    };
    onClose: () => void;
    open: boolean;
    size?: Size;
    title?: DDSModalTitleProps["children"] | DDSModalTitleProps;
    unmountOnClose?: boolean;
}
export type DDSModalAPI = DDSDefaultAPI<HTMLDivElement>;
